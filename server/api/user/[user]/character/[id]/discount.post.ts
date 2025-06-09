import { Audits, Users, ShopModel } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user: sessionUser } = await requireRole('Staff', event);

  const userId = getRouterParam(event, 'user', { decode: true });
  const id = getRouterParam(event, 'id', { decode: true });

  if (!userId || !id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'User ID and Character ID are required',
    });

  const body = await readBody<{ coupons?: Coupon[]; credits?: Credit[] }>(
    event,
  );

  if (!body.coupons && !body.credits)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'No coupons or credits provided',
    });

  const user = await Users.findOne({
    $or: idOrNameQuery(userId, 'name'),
  }).exec();
  if (!user)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'User not found',
    });

  const character = user.characters.find((c) => c._id!.toString() === id);
  if (!character)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Character not found',
    });

  const names = new Set<string>([
    ...(body.coupons?.map((c) => c.shop) ?? []),
    ...(body.credits?.map((c) => c.shop) ?? []),
  ]);

  const nameMap = new Map<string, string>();
  for (const name of names) {
    const shop = await ShopModel.findOne({ name }).select('_id').lean().exec();
    if (!shop)
      throw createError({
        statusCode: 404,
        statusMessage: 'Not Found',
        message: `Shop ${name} not found`,
      });
    nameMap.set(name, shop._id!.toString());
  }

  if (body.coupons)
    character.coupons.push(
      ...body.coupons.map((c) => ({ ...c, shop: nameMap.get(c.shop)! })),
    );

  if (body.credits)
    character.credits.push(
      ...body.credits.map((c) => ({ ...c, shop: nameMap.get(c.shop)! })),
    );

  await user.save();
  await Audits.create({
    member: sessionUser.name,
    action: `Gave discounts to ${userId} ${id}`,
    other: Array.from(names).join(', '),
  });

  return body;
});
