import { ClassModel } from '~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const id = event.context.params?.id;
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Class is required',
    });

  const cls = await ClassModel.findOne({ $or: [{ _id: id }, { name: id }] })
    .lean<CharacterClass>()
    .exec();

  if (!cls)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Class ${id} not found`,
    });

  return cls.subclasses;
});
