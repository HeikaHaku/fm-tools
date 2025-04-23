import { Audits } from '~~/server/models';

export const middleware = ['user'];

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = event.context;
  const { user: sessionUser } = session!;

  const id = event.context.params?.id;
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Character ID is required',
    });

  // Minimize payload by checking for different values on front-end, only update changed values
  const body = await readBody<Partial<Character>>(event);

  const index = user!.characters.findIndex((c) => c._id!.toString() === id);
  if (index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Character not found',
    });

  const [updated] = user!.characters.splice(index, 1, {
    ...user!.characters[index],
    ...body,
  });

  await user!.save();

  if (!isSelf) {
    const { first, last } = updated.name;

    await Audits.create({
      member: sessionUser!.name,
      action: `Updated Character from ${user!._id}`,
      other: `${first}${last ? ` ${last}` : ''} (${updated._id})`,
    });
  }

  return updated;
});
