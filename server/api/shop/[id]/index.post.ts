import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';
import { shopSchema } from '~~/shared/zod';

const shopSchemaWithId = shopSchema.extend({ _id: z.string() });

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

  const deep = getQuery(event).deep === 'true';

  const result = shopSchemaWithId.safeParse(await readBody<Shop>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid shop data',
      data: z.treeifyError(result.error),
    });

  const { categories, ...body } = result.data;

  const shop = await ShopModel.findOneAndUpdate(
    { $or: idOrNameQuery(id, 'name') },
    deep ? { categories, ...body } : body,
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
