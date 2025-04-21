import ShopModel from '~/server/models/shop';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const shopId = event.context.params?.shopId;
  // Category is technically optional, but will be set
  // to Uncategorized on front-end before calling this route.
  const category = event.context.params?.category;
  const item = event.context.params?.item;

  if (!shopId || !category || !item)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Shop ID/Name, Category Name, and Item are required.',
    });

  const shop = await ShopModel.findOne({
    $and: [
      { $or: [{ _id: shopId, name: shopId }] },
      { 'inventory.category': category },
    ],
  });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${shopId}" or Category "${category}" not found.`,
    });

  const inventory = shop.inventory.find(
    (inv) => inv.category === category,
  )?.items;

  const index = inventory?.findIndex((i) => i.name === item);
  if (index === undefined || index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Item "${item}" not found in category "${category}" in shop "${shopId}".`,
    });

  const deleted = inventory?.splice(index, 1);

  if (!deleted || deleted.length === 0) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Item "${item}" not found in category "${category}" in shop "${shopId}".`,
    });
  }

  await shop.save();

  await Audits.create({
    member: user.username,
    action: 'Deleted Item',
    other: item,
  });

  return {
    message: `Item "${item}" deleted from category "${category}" in shop "${shopId}".`,
    item: deleted?.[0],
  };
});
