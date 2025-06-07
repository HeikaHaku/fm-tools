import PowerLevelModel from '~~/server/models/powerLevel';
import Audits from '~~/server/models/audit';
import { powerLevelSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const query = getQuery(event);
  const localized = query.localized === 'true';

  const result = powerLevelSchema.safeParse(await readBody<PowerLevel>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid power level data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;
  const id = getRouterParam(event, 'id', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'ID is required',
    });

  const powerLevel = await PowerLevelModel.findOneAndUpdate(
    { $or: idOrNameQuery(id, localized ? 'localized' : 'name') },
    body,
    {
      new: true,
    },
  )
    .lean<PowerLevel>()
    .exec();

  if (!powerLevel)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Power level not found',
    });

  await Audits.create({
    member: user.name,
    action: 'Updated Power Level',
    other: powerLevel.name,
  });

  return powerLevel;
});
