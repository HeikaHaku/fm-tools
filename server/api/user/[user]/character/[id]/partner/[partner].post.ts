import { Audits } from '~~/server/models';

export const middleware = ['user'];

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = event.context;
  const { user: sessionUser } = session!;

  const id = event.context.params?.id;
  const partner = event.context.params?.partner;
  if (!id || !partner)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Character ID and Partner ID are required',
    });

  const character = user!.characters.find((c) => c._id!.toString() === id);
  if (!character)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Character not found',
    });

  const index = character.partners.findIndex(
    (p) => p._id!.toString() === partner,
  );
  if (index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Partner not found',
    });

  // Minimize payload by checking for different values on front-end, only update changed values
  const body = await readBody<Partial<Partner>>(event);

  const [updated] = character.partners.splice(index, 1, {
    ...character.partners[index],
    ...body,
  });

  try {
    await user!.save();
  } catch (err) {
    if ((err as Error)?.message?.includes('Duplicate Partner name detected'))
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: 'Duplicate Partner name detected',
      });

    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to save user',
    });
  }

  if (!isSelf) {
    const { first, last } = updated.name;

    await Audits.create({
      member: sessionUser!.name,
      // Can't use character name because user can have multiple characters with the same name
      action: `Updated Partner to Character ${character._id} from ${user!._id}`,
      other: `${first}${last ? ` ${last}` : ''} (${updated._id})`,
    });
  }

  return updated;
});
