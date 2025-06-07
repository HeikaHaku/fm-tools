import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';
import { shopSchema } from '~~/shared/zod';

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

  const result = shopSchema.safeParse(await readBody<Shop>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid shop data',
      data: z.treeifyError(result.error),
    });

  const { categories, ...body } = result.data;

  const shop = await ShopModel.findOneAndUpdate(
    { $or: idOrNameQuery(id, 'name') },
    body,
    {
      new: true,
    },
  )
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
    action: 'Updated Shop',
    other: shop.name,
  });

  return shop;
});
