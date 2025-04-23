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

  // Normally, check for name, but character names aren't unique per user.
  const index = user!.characters.findIndex((c) => c._id!.toString() === id);
  if (index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Character not found',
    });

  const [deleted] = user!.characters.splice(index, 1);

  await user!.save();

  if (!isSelf) {
    const { first, last } = deleted.name;

    await Audits.create({
      member: sessionUser!.name,
      action: `Deleted Character from ${user!._id}`,
      other: `${first}${last ? ` ${last}` : ''} (${deleted._id})`,
    });
  }

  return deleted;
});
