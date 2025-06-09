import { Audits } from '~~/server/models';
import { partnerSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = await resolveUser(event);
  const { user: sessionUser } = session!;

  const id = getRouterParam(event, 'id', { decode: true });
  const partner = getRouterParam(event, 'partner', { decode: true });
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

  const result = partnerSchema
    .and(z.object({ _id: z.string() }))
    .safeParse(await readBody<Partner>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid partner data',
      data: z.treeifyError(result.error),
    });

  // Minimize payload by checking for different values on front-end, only update changed values
  const { _id, custom, type, ...body } = result.data as typeof result.data & {
    custom?: boolean;
  };

  if (_id !== partner)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Partner ID does not match',
    });

  const [updated] = character.partners.splice(index, 1, {
    ...character.partners[index],
    ...body,
  } as Partner);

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
    const { first, last } = updated!.name;

    await Audits.create({
      member: sessionUser!.name,
      // Can't use character name because user can have multiple characters with the same name
      action: `Updated Partner to Character ${character._id} from ${user!._id}`,
      other: `${first}${last ? ` ${last}` : ''} (${updated!._id})`,
    });
  }

  return updated;
});
