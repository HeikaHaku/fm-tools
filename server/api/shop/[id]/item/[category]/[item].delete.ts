import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  // Category is technically optional, but will be set
  // to Uncategorized on front-end before calling this route.
  const category = getRouterParam(event, 'category', { decode: true });
  const item = getRouterParam(event, 'item', { decode: true });

  if (!id || !category || !item)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Shop ID/Name, Category Name, and Item are required.',
    });

  const shop = await ShopModel.findOne({ $or: idOrNameQuery(id, 'name') });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${id}" not found.`,
    });

  const cat = shop.categories.find(
    (cat) => cat.name === category || cat._id!.toString() === category,
  )?.items;

  const index = cat?.findIndex(
    (i) => i.name === item || i._id!.toString() === item,
  );
  if (index === undefined || index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Item "${item}" not found in category "${category}" in shop "${id}".`,
    });

  const [deleted] = cat!.splice(index, 1);

  await shop.save();

  await Audits.create({
    member: user.name,
    action: 'Deleted Item',
    other: item,
  });

  return {
    message: `Item "${item}" deleted from category "${category}" in shop "${id}".`,
    item: deleted,
  };
});
