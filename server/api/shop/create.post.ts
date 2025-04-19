import ShopModel from '~/server/models/shop';

export default defineEventHandler(async (event) => {
  await connectMongoose();
  // TODO: Auth check, Role check, Audit

  const body = await readBody<Shop>(event);

  const shop = await ShopModel.create<Shop>(body);
  if (!shop) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create shop',
    });
  }

  return shop;
});
