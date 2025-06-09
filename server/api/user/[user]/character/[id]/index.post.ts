import type { ZodType } from 'zod/v4';
import { Audits } from '~~/server/models';
import { characterSchema } from '~~/shared/zod';
import { inventoryItemSchema } from '~~/shared/zod-helpers';

const inventoryUpdateSchema = inventoryItemSchema.extend({
  _id: z.string(),
}) satisfies ZodType<InventoryItem>;

const characterUpdateSchema = characterSchema.and(
  z.object({ _id: z.string() }),
);

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = await resolveUser(event);
  const { user: sessionUser } = session!;

  const isStaff = sessionUser && sessionUser.role !== 'Member';

  const id = getRouterParam(event, 'id', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Character ID is required',
    });

  const { character: char, quantities } = await readBody<{
    character: Partial<Character>;
    quantities?: { [id: string]: { quantity: number; basePrice: number } };
  }>(event);

  const inventory =
    z.array(inventoryUpdateSchema).safeParse(char.inventory).data ?? [];

  const result = characterUpdateSchema.safeParse(char);
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid character data',
      data: z.treeifyError(result.error),
    });

  // Minimize payload by checking for different values on front-end, only update changed values
  const {
    partners,
    inventory: _inventory,
    ep,
    veteran,
    credits,
    coupons,
    type,
    custom,
    _id,
    ...body
  } = result.data as typeof result.data & { custom?: boolean };

  if (_id !== id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Character ID does not match',
    });

  const index = user!.characters.findIndex((c) => c._id!.toString() === id);
  if (index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Character not found',
    });

  let items: InventoryItem[] = [];
  if (isStaff && quantities) {
    items = inventory
      .map((item) => {
        const adjusted = [...item.price.adjusted];
        const total = adjusted.reduce((acc, curr) => acc + curr.quantity, 0);
        const entry = quantities[item._id!];
        const quantity = entry?.quantity ?? -1;

        if (quantity === -1) return item; // No change needed

        if (quantity === 0) return null; // Remove item if quantity is 0

        const basePrice = entry?.basePrice ?? 0;

        if (quantity > total) {
          // Increase quantity starting from the base price
          const extra = quantity - total;
          const existing = adjusted.find((price) => price.price === basePrice);
          if (existing) {
            existing.quantity += extra;
          } else {
            adjusted.push({
              quantity: extra,
              price: basePrice,
            });
          }
        } else if (quantity < total) {
          // Reduce quantity starting from the lowest price
          let toRemove = total - quantity;
          while (toRemove > 0) {
            const lowest = adjusted.reduce((min, curr) =>
              curr.price < min.price ? curr : min,
            );
            if (lowest.quantity > toRemove) {
              lowest.quantity -= toRemove;
              toRemove = 0;
            } else {
              toRemove -= lowest.quantity;
              adjusted.splice(adjusted.indexOf(lowest), 1);
            }
          }
        } else return item;

        const newTotal = adjusted.reduce((acc, curr) => acc + curr.quantity, 0);

        return newTotal === 0
          ? null
          : { ...item, price: { ...item.price, adjusted } };
      })
      .filter(Boolean) as InventoryItem[]; // Filter out nulls

    const invResult = z.array(inventoryUpdateSchema).safeParse(items);

    if (!invResult.success)
      return createError({
        statusCode: 400,
        message: 'Invalid inventory data',
        data: z.treeifyError(invResult.error),
      });

    items = invResult.data; // Even though it shouldn't change, use the validated data anyway.
  }

  const [updated] = user!.characters.splice(index, 1, {
    ...user!.toObject().characters[index],
    ...(isStaff
      ? {
          inventory: items,
          ep,
          veteran,
        }
      : {}),
    ...body,
  } as Character);

  await user!.save();

  if (!isSelf) {
    const { first, last } = updated!.name;

    await Audits.create({
      member: sessionUser!.name,
      action: `Updated Character from ${user!._id}`,
      other: `${first}${last ? ` ${last}` : ''} (${updated!._id})`,
    });
  }

  return updated;
});
