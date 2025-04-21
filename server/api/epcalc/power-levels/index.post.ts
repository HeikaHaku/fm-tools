import PowerLevelModel from '~/server/models/powerLevel';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const body = await readBody<PowerLevel>(event);

  const powerLevel = await PowerLevelModel.create<PowerLevel>(body);
  if (!powerLevel)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create power level.',
    });

  await Audits.create({
    member: user.username,
    action: 'Created Power Level',
    other: powerLevel.name,
  });

  return powerLevel;
});
