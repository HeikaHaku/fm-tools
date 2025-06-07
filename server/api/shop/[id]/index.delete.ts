import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'ID is required',
    });

  const shop = await ShopModel.findOneAndDelete({
    $or: idOrNameQuery(id, 'name'),
  })
    .lean<Shop>()
    .exec();
  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Shop not found',
    });

  await Audits.create({
    member: user.name,
    action: 'Deleted Shop',
    other: shop.name,
  });

  return {
    message: `Shop ${shop.name} deleted successfully`,
  };
});
