import ShopModel from '~/server/models/shop';

export default defineEventHandler(async (event) => {
  // TODO: Auth check, Role check, Audit
  await connectMongoose();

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

  const body = await readBody(event);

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

  return {
    message: `Item "${body.name}" added to category "${category}" in shop "${shopId}".`,
    item: body,
  };
});
