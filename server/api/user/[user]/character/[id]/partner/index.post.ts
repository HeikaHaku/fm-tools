import { Audits } from '~~/server/models';
import { partnerSchema } from '~~/shared/zod';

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

  const character = user!.characters.find((c) => c._id!.toString() === id);
  if (!character)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Character not found',
    });

  const result = partnerSchema.safeParse(await readBody<Partner>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid partner data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;

  character.partners.push(body);

  try {
    await user!.save();
  } catch (err) {
    if (
      err instanceof Error &&
      /Duplicate Partner name detected/.test(err.message)
    )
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
    const { first, last } = body.name;

    await Audits.create({
      member: sessionUser!.name,
      // Can't use character name because user can have multiple characters with the same name
      action: `Added Partner to Character ${character._id} from ${user!._id}`,
      other: `${first}${last ? ` ${last}` : ''} (${character._id})`,
    });
  }

  return body;
});
