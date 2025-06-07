import { Audits } from '~~/server/models';
import { characterSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = await resolveUser(event);
  const { user: sessionUser } = session!;

  const id = getRouterParam(event, 'id', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Character ID is required',
    });

  const result = characterSchema
    .and(z.object({ _id: z.string() }))
    .safeParse(await readBody<Character>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid character data',
      data: z.treeifyError(result.error),
    });

  // Minimize payload by checking for different values on front-end, only update changed values
  const {
    partners,
    inventory,
    ep,
    veteran,
    credits,
    coupons,
    type,
    custom,
    _id,
    ...body
  } = result.data as typeof result.data & { custom?: boolean };

  if (_id !== id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Character ID does not match',
    });

  const index = user!.characters.findIndex((c) => c._id!.toString() === id);
  if (index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Character not found',
    });

  const [updated] = user!.characters.splice(index, 1, {
    ...user!.toObject().characters[index],
    ...body,
  } as Character);

  await user!.save();

  if (!isSelf) {
    const { first, last } = updated!.name;

    await Audits.create({
      member: sessionUser!.name,
      action: `Updated Character from ${user!._id}`,
      other: `${first}${last ? ` ${last}` : ''} (${updated!._id})`,
    });
  }

  return updated;
});
