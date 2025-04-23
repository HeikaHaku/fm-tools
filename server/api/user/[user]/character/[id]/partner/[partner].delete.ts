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

  const [deleted] = character.partners.splice(index, 1);
  await user!.save();

  if (!isSelf) {
    const { first, last } = deleted.name;

    await Audits.create({
      member: sessionUser!.name,
      action: `Deleted Partner from Character ${character._id} from ${user!._id}`,
      other: `${first}${last ? ` ${last}` : ''} (${deleted._id})`,
    });
  }

  return deleted;
});
