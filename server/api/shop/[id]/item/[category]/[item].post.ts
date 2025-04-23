import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = event.context.params?.id;
  // Category is technically optional, but will be set
  // to Uncategorized on front-end before calling this route.
  const category = event.context.params?.category;
  const item = event.context.params?.item;

  if (!id || !category || !item) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Shop ID/Name, Category Name, and Item are required.',
    });
  }

  const body = await readBody<Item>(event);

  const shop = await ShopModel.findOne({
    $and: [
      { $or: [{ _id: id, name: id }] },
      { 'inventory.category': category },
    ],
  });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${id}" or Category "${category}" not found.`,
    });

  const inventory = shop.inventory.find(
    (inv) => inv.category === category,
  )?.items;
  const index = inventory?.findIndex((i) => i.name === item);

  if (index === undefined || index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Item "${item}" not found in category "${category}" in shop "${id}".`,
    });

  inventory?.splice(index, 1, body);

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
