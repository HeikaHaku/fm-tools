import ShopModel from '~~/server/models/shop';

export default defineEventHandler(async (event) => {
  await connectMongoose();
  const id = event.context.params?.id;

  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'ID is required',
    });

  const shop = await ShopModel.findOne({ $or: [{ _id: id }, { name: id }] })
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
