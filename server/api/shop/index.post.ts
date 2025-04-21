import ShopModel from '~/server/models/shop';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const body = await readBody<Shop>(event);

  const shop = await ShopModel.create<Shop>(body);
  if (!shop) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create shop',
    });
  }

  await Audits.create({
    member: user.username,
    action: 'Created Shop',
    other: shop.name,
  });

  return shop;
});
