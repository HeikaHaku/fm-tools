import PowerLevelModel from '~~/server/models/powerLevel';

export default defineEventHandler(async () => {
  await connectMongoose();

  const powerLevels = await PowerLevelModel.find()
    .sort({ value: 1 })
    .lean<PowerLevel[]>()
    .exec();

  if (!powerLevels || powerLevels.length === 0)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Power levels not found',
    });

  return powerLevels;
});
