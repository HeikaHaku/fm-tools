import ShopModel from '~/server/models/shop';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const shopId = event.context.params?.shopId;
  // Category is technically optional, but will be set
  // to Uncategorized on front-end before calling this route.
  const category = event.context.params?.category;

  if (!shopId || !category) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Shop ID/Name and Category Name are required.',
    });
  }

  const body = await readBody<Item>(event);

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

  shop.inventory.find((inv) => inv.category === category)?.items.push(body);

  await shop.save();

  await Audits.create({
    member: user.username,
    action: 'Created Item',
    other: body.name,
  });

  return {
    message: `Item "${body.name}" added to category "${category}" in shop "${shopId}".`,
    item: body,
  };
});
