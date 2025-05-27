import { CustomDigimonModel } from '~~/server/models';
import { customDigimonSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  const result = z
    .strictObject(
      customDigimonSchema.omit({ creator: true, custom: true, type: true })
        .shape,
    )
    .safeParse(await readBody<Partial<CustomDigimon>>(event));

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Invalid request body.',
      data: result.error.message,
    });
  }

  const body: Partial<CustomDigimon> = result.data;

  if (body.custom) {
    delete body.custom;
  }

  if (body._id || body.creator)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'You cannot set _id or creator',
    });

  // Technically validated by zod, but just in case
  if (!body.forms)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'You must set at least one form',
    });

  const { user } = await getUserSession(event);

  if (user) body.creator = user.id;

  const customDigimon = await CustomDigimonModel.create(body);

  if (!customDigimon)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create custom digimon',
    });

  return customDigimon;
});
