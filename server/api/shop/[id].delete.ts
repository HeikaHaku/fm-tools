import ShopModel from '~/server/models/shop';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = event.context.params?.id;
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'ID is required',
    });

  const shop = await ShopModel.findOneAndDelete({
    $or: [{ _id: id }, { name: id }],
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
    member: user.username,
    action: 'Deleted Shop',
    other: shop.name,
  });

  return {
    message: `Shop ${shop.name} deleted successfully`,
  };
});
