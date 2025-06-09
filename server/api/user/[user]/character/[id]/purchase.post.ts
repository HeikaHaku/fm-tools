import type { ZodType } from 'zod/v4';
import { Audits, ShopModel, ConfigModel } from '~~/server/models';

function flattenShopInventory(
  shop: Shop,
): Map<string, Item & { shop: string; currency: Currency }> {
  const map = new Map<string, Item & { shop: string; currency: Currency }>();
  for (const category of shop.categories) {
    for (const item of category.items) {
      map.set(item.name, { ...item, shop: shop.name, currency: shop.currency });
    }
  }
  return map;
}

function hasAll<T extends Discount>(
  owned: T[],
  used: T[],
  compare: (a: T, b: T) => boolean,
): boolean {
  return used.every((u) => owned.some((o) => compare(o, u)));
}

const cartItemSchema = z.array(
  z.object({
    name: z.string(),
    quantity: z.number().int().positive(),
    shop: z.string(),
    user: z.string(),
  }),
) satisfies ZodType<CartItem[]>;

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = await resolveUser(event);
  const { user: sessionUser } = session!;

  const id = getRouterParam(event, 'id', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Character ID is required',
    });

  const { cart: body, discounts } = await readBody<{
    cart: CartItem[];
    discounts?: { coupons?: Coupon[]; credits?: Credit[] };
  }>(event);

  const result = cartItemSchema.safeParse(body);
  if (!result.success)
    return createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Invalid cart data',
      data: z.treeifyError(result.error),
    });

  const cart = result.data;

  if (!cart || cart.length === 0)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Cart is required',
    });

  const character = user!.characters.find((c) => c._id!.toString() === id);
  if (!character)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Character not found',
    });

  // Fetch all shops in the cart
  const shops = await ShopModel.find({
    name: { $in: Array.from(new Set(cart.map((item) => item.shop))) },
  })
    .lean<Shop[]>({ defaults: true })
    .exec();
  const shopMaps = new Map<
    string,
    Map<string, Item & { shop: string; currency: Currency }>
  >();

  for (const shop of shops) {
    shopMaps.set(shop.name, flattenShopInventory(shop));
  }

  // Pull config setting for discount mode
  const discountMode =
    (
      await ConfigModel.findOne({ name: 'discountMode' })
        .lean<ConfigSetting>()
        .exec()
    )?.value === 'Add'
      ? 'Add'
      : 'Multiply';

  const itemsAdded: { name: string; quantity: number }[] = [];
  const itemsToAdd: InventoryItem[] = [];
  const usedCredits: Credit[] = [];
  const usedCoupons: Coupon[] = [];
  const currencySpent: { [currency in Currency]?: number } = {};

  const failedPurchases: CartItem[] = [];

  for (const cartItem of cart) {
    const { name, quantity, shop } = cartItem;

    if (quantity <= 0) continue;

    const shopMap = shopMaps.get(shop);
    const shopItem = shopMap?.get(name);
    if (!shopItem) {
      failedPurchases.push(cartItem);
      continue;
    }

    const existingQty =
      character.inventory
        .find((i) => i.name === name)
        ?.price.adjusted.reduce(
          (sum, adjusted) => sum + adjusted.quantity,
          0,
        ) ?? 0;

    if (shopItem.limit && existingQty + quantity > shopItem.limit) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: `Cannot purchase more than ${shopItem.limit} of ${name}`,
      });
    }

    const matchingCredits =
      discounts?.credits?.filter((c) => c.shop === shop) ?? [];
    const matchingCoupons =
      discounts?.coupons?.filter((c) => c.shop === shop) ?? [];

    if (
      (discounts?.credits?.length &&
        !hasAll(
          character.credits,
          matchingCredits,
          (a, b) => a._id === b._id,
        )) ||
      (discounts?.coupons?.length &&
        !hasAll(character.coupons, matchingCoupons, (a, b) => a._id === b._id))
    )
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: `User does not possess all specified credits or coupons for shop ${shop}`,
      });

    const subtotal = shopItem.price * quantity;
    let remainingCost = subtotal;

    for (const credit of matchingCredits) {
      const creditLimit = credit.priceLimit;
      const creditUsed = Math.min(creditLimit, remainingCost);
      remainingCost -= creditUsed;
      usedCredits.push(credit);
    }

    // Calculate the final price for storage (pre-credit, coupon only)
    let finalPricePerItem = shopItem.price;

    if (discountMode === 'Add') {
      const totalDiscount = matchingCoupons.reduce(
        (sum, c) => sum + c.discount,
        0,
      );
      finalPricePerItem = Math.round(
        Math.max(shopItem.price * (1 - totalDiscount / 100), 0),
      );
    } else {
      for (const coupon of matchingCoupons)
        finalPricePerItem *= 1 - coupon.discount / 100;
      finalPricePerItem = Math.round(Math.max(finalPricePerItem, 0));
    }

    const totalCost = remainingCost;
    currencySpent[shopItem.currency as Currency] =
      (currencySpent[shopItem.currency as Currency] || 0) + totalCost;

    if (shopItem.name === 'Energy Point') {
      character.ep += quantity;
      itemsAdded.push({ name: shopItem.name, quantity });
      continue;
    }

    const existing = character.inventory.find((i) => i.name === shopItem.name);

    itemsAdded.push({ name: shopItem.name, quantity });

    if (existing) {
      const adjusted = existing.price.adjusted.find(
        (a) => a.price === finalPricePerItem,
      );
      if (adjusted) adjusted.quantity += quantity;
      else existing.price.adjusted.push({ price: finalPricePerItem, quantity });
    } else {
      const { shop: _shop, currency, hidden, veteran, ...item } = shopItem;
      itemsToAdd.push({
        ...item,
        veteran: veteran ?? false,
        price: {
          base: shopItem.price,
          adjusted: [{ price: finalPricePerItem, quantity }],
          currency,
        },
      });
    }
  }

  if (isSelf) {
    for (const [currency, amount] of Object.entries(currencySpent)) {
      const curr = currency as Currency;
      if (user!.currencies[curr] < amount!)
        throw createError({
          statusCode: 400,
          statusMessage: 'Bad Request',
          message: `You do not have enough ${curr} to complete this purchase.`,
        });
      user!.currencies[curr] -= amount;
    }
  }

  if (itemsToAdd.length === 0 && failedPurchases.length > 0)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'No valid items to add to character inventory.',
    });

  character.inventory.push(...itemsToAdd);
  character.credits = character.credits.filter(
    (c) => !usedCredits.some((u) => u._id === c._id),
  );
  character.coupons = character.coupons.filter(
    (c) => !usedCoupons.some((u) => u._id === c._id),
  );

  await user!.save();

  if (!isSelf && itemsAdded.length > 0)
    await Audits.create({
      member: sessionUser!.name,
      action: `Added Items to Character ${id} from User ${user!.name}`,
      other: itemsAdded.map((i) => `${i.name} x${i.quantity}`).join(', '),
    });

  return {
    success: true,
    added: itemsToAdd,
    spent: currencySpent,
    failedPurchases,
  };
});
