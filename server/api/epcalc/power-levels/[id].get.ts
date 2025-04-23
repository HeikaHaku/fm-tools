import PowerLevelModel from '~~/server/models/powerLevel';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const id = event.context.params?.id;

  const query = getQuery(event);
  const localized = query.localized === 'true';

  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'ID is required',
    });

  const powerLevel = await PowerLevelModel.findOne({
    $or: [{ _id: id }, localized ? { localized: id } : { name: id }],
  })
    .lean<PowerLevel>()
    .exec();

  if (!powerLevel)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Power level not found',
    });

  return powerLevel;
});
