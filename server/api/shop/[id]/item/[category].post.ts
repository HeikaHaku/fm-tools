import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';
import { itemSchema } from '~~/shared/zod-helpers';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  // Category is technically optional, but will be set
  // to Uncategorized on front-end before calling this route,
  // and set here as well just in case.
  const category =
    getRouterParam(event, 'category', { decode: true }) ?? 'Uncategorized';

  if (!id || !category) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Shop ID/Name and Category Name are required.',
    });
  }

  const result = itemSchema.safeParse(await readBody<Item>(event));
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

  const categoryToUpdate = shop.categories.find(
    (cat) => cat.name === category || cat._id!.toString() === category,
  );

  if (!categoryToUpdate) {
    if (category.toLowerCase() === 'uncategorized')
      shop.categories.push({
        name: 'Uncategorized',
        items: [body],
      });
    else
      throw createError({
        statusCode: 404,
        statusMessage: 'Not Found',
        message: `Category "${category}" not found in shop "${id}".`,
      });
  } else categoryToUpdate.items.push(body);

  await shop.save();

  await Audits.create({
    member: user.name,
    action: 'Created Item',
    other: body.name,
  });

  return {
    message: `Item "${body.name}" added to category "${category}" in shop "${id}".`,
    item: body,
  };
});
