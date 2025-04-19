import ShopModel from '~/server/models/shop';

export default defineEventHandler(async (event) => {
  // TODO: Auth check, Role check, Audit
  await connectMongoose();

  const body = await readBody<Shop[]>(event);

  const shops = await ShopModel.create<Shop>(...body);

  if (!shops) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create shops',
    });
  }

  const names = shops.map((shop) => shop.name).join(', ');

  return { message: `Shops [${names}] created successfuly.` };
});
