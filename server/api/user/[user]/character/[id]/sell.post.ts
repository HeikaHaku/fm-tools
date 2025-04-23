import { Audits, ConfigModel } from '~~/server/models';

export const middleware = ['user'];

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = event.context;
  const { user: sessionUser } = session!;

  const { id } = event.context.params!;
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Character ID is required',
    });

  const { cart } = await readBody<{
    cart: { name: string; quantity: number }[];
  }>(event);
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

  const inventory = character.inventory;
  const refundSummary: { [currency in Currency]?: number } = {};
  const soldItems: string[] = [];

  const sellValue =
    Math.max(
      0,
      Math.min(
        Number(
          (
            (await ConfigModel.findOne({ key: 'sellValue' })
              .lean<ConfigSetting>()
              .exec()) || { value: '100' }
          ).value,
        ),
        100,
      ),
    ) / 100;

  for (const cartItem of cart) {
    const invItem = inventory.find((i) => i.name === cartItem.name);
    if (!invItem) continue;

    let qtyToSell = cartItem.quantity;
    const adjusted = invItem.price.adjusted.sort((a, b) => b.price - a.price);

    for (const entry of adjusted) {
      if (qtyToSell <= 0) break;

      const sellQty = Math.min(qtyToSell, entry.quantity);
      const refund = Math.round(entry.price * sellQty * sellValue);

      refundSummary[invItem.price.currency] =
        (refundSummary[invItem.price.currency] || 0) + refund;

      entry.quantity -= sellQty;
      qtyToSell -= sellQty;
    }

    // Remove adjusted entries with 0 quantity
    invItem.price.adjusted = adjusted.filter((e) => e.quantity > 0);

    // If no more adjusted entries, remove the item from inventory
    if (invItem.price.adjusted.length === 0) {
      const idx = inventory.indexOf(invItem);
      if (idx !== -1) inventory.splice(idx, 1);
    }

    soldItems.push(`${cartItem.name} x${cartItem.quantity - qtyToSell}`);
  }

  if (isSelf)
    for (const [currency, amount] of Object.entries(refundSummary))
      user!.currencies[currency as Currency] += amount;

  await user!.save();

  if (!isSelf && soldItems.length > 0)
    await Audits.create({
      member: sessionUser!.name,
      action: `Sold Items from Character ${id} from User ${user!.name}`,
      other: soldItems.join(', '),
    });

  return { success: true, refund: refundSummary, sold: soldItems };
});
