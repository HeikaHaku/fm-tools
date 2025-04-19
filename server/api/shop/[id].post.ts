import ShopModel from '~/server/models/shop';

export default defineEventHandler(async (event) => {
  // TODO: Auth check, Role check, Audit
  await connectMongoose();

  const id = event.context.params?.id;
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'ID is required',
    });

  const body = await readBody<Shop>(event);

  const shop = await ShopModel.findOneAndUpdate(
    { $or: [{ _id: id }, { name: id }] },
    body,
    {
      new: true,
    },
  );

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Shop not found',
    });

  return shop;
});
