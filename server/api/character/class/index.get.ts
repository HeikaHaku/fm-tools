import ClassModel from '~~/server/models/class';

export default defineEventHandler(async () => {
  await connectMongoose();

  const classes = await ClassModel.find().lean<CharacterClass[]>().exec();

  if (!classes) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to fetch classes',
    });
  }

  return classes;
});
