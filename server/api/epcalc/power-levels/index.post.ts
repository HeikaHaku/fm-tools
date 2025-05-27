import PowerLevelModel from '~~/server/models/powerLevel';
import Audits from '~~/server/models/audit';
import { powerLevelSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const result = powerLevelSchema.safeParse(await readBody<PowerLevel>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid power level data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;

  const powerLevel = await PowerLevelModel.create<PowerLevel>(body);
  if (!powerLevel)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create power level.',
    });

  await Audits.create({
    member: user.name,
    action: 'Created Power Level',
    other: powerLevel.name,
  });

  return powerLevel;
});
