import { CustomDigimonModel } from '~~/server/models';

export default defineEventHandler(async (event) => {
  const body = await readBody<Partial<CustomDigimon>>(event);

  if (body.custom) {
    delete body.custom;
  }

  if (body._id || body.creator)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'You cannot set _id or creator',
    });

  if (!body.forms)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'You must set at least one form',
    });

  const user = await getUserSession(event);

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
