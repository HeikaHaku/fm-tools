import { ClassModel } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const id = getRouterParam(event, 'id', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'ID is required',
    });

  const cls = await ClassModel.findOne(idOrNameQuery(id, 'name'))
    .lean<CharacterClass>()
    .exec();

  if (!cls)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Class ${id} not found`,
    });

  return cls;
});
