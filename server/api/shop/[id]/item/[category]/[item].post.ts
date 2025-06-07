import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';
import { itemSchema } from '~~/shared/zod-helpers';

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

  const result = itemSchema.safeParse(await readBody<Item>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid item data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;

  const shop = await ShopModel.findOne({
    $and: [{ $or: idOrNameQuery(id, 'name') }, { 'categories.name': category }],
  });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${id}" or Category "${category}" not found.`,
    });

  const cat = shop.categories.find((cat) => cat.name === category)?.items;
  const index = cat?.findIndex((i) => i.name === item);

  if (index === undefined || index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Item "${item}" not found in category "${category}" in shop "${id}".`,
    });

  cat?.splice(index, 1, body);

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
