import PowerLevelModel from '~/server/models/powerLevel';

export default defineEventHandler(async (event) => {
  // TODO: Auth check, Role check, Audit
  await connectMongoose();

  const body = await readBody<PowerLevel>(event);

  const powerLevel = await PowerLevelModel.create<PowerLevel>(body);
  if (!powerLevel)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create power level.',
    });

  return powerLevel;
});
