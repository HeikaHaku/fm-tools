import ShopModel from '~~/server/models/shop';

export default defineEventHandler(async (event) => {
  await connectMongoose();
  const id = getRouterParam(event, 'id', { decode: true });

  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'ID is required',
    });

  const shop = await ShopModel.findOne({ $or: idOrNameQuery(id, 'name') })
    .lean<Shop>({ defaults: true })
    .exec();

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Shop not found',
    });

  return shop;
});
