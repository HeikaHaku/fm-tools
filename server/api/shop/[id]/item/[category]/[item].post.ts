import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';
import { itemSchema } from '~~/shared/zod-helpers';

const itemSchemaWithId = itemSchema.extend({ _id: z.string() });

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  // Category is technically optional, but will be set
  // to Uncategorized on front-end before calling this route.
  const category = getRouterParam(event, 'category', { decode: true });
  const item = getRouterParam(event, 'item', { decode: true });

  if (!id || !category || !item) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Shop ID/Name, Category Name, and Item are required.',
    });
  }

  const result = itemSchemaWithId.safeParse(await readBody<Item>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid item data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;

  const shop = await ShopModel.findOne({ $or: idOrNameQuery(id, 'name') });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${id}" not found.`,
    });

  const originalCategory = shop.categories.find((cat) =>
    cat.items.some((i) => i.name === item || i._id!.toString() === item),
  );

  if (originalCategory) {
    // index can't be -1 here because we found the item in the original category
    const index = originalCategory.items.findIndex(
      (i) => i.name === item || i._id!.toString() === item,
    );

    if (originalCategory.name !== category) {
      originalCategory.items.splice(index, 1);

      const cat = shop.categories.find(
        (cat) => cat.name === category || cat._id!.toString() === category,
      );
      if (!cat) {
        if (category.toLowerCase() === 'uncategorized') {
          shop.categories.push({
            name: 'Uncategorized',
            items: [body],
          });
        } else {
          throw createError({
            statusCode: 404,
            statusMessage: 'Not Found',
            message: `Category "${category}" not found in shop "${id}".`,
          });
        }
      } else cat.items.push(body);
    } else originalCategory.items.splice(index, 1, body);
  } else
    // Item was not found in any category, so throw an error
    // TODO: Allow items to be moved from one shop to another?
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Item "${item}" not found in any category in shop "${id}".`,
    });

  await shop.save();

  await Audits.create({
    member: user.name,
    action: 'Updated Item',
    other: body.name,
  });

  return {
    message: `Item "${item}" updated in category "${category}" in shop "${id}".`,
    item: body,
  };
});
