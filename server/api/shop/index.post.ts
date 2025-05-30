import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';
import { shopSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const result = shopSchema.safeParse(await readBody<Shop>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid shop data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;

  const shop = await ShopModel.create<Shop>(body);
  if (!shop) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create shop',
    });
  }

  await Audits.create({
    member: user.name,
    action: 'Created Shop',
    other: shop.name,
  });

  return shop;
});
