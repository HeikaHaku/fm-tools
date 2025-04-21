import ShopModel from '~/server/models/shop';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const body = await readBody<Shop[]>(event);

  // Not strictly required, but doing a spread to show it's meant to be an array
  const shops = await ShopModel.create<Shop>(...body);

  if (!shops) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create shops',
    });
  }

  const names = shops.map((shop) => shop.name).join(', ');

  await Audits.create({
    member: user.username,
    action: `Uploaded ${shops.length} Shop${shops.length === 1 ? 's' : ''}`,
    other: names,
  });

  return { message: `Shops [${names}] created successfuly.` };
});
