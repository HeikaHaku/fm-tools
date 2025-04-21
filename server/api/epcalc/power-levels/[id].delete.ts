import PowerLevelModel from '~/server/models/powerLevel';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const query = getQuery(event);
  const localized = query.localized === 'true';

  const id = event.context.params?.id;

  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'ID is required',
    });

  const powerLevel = await PowerLevelModel.findOneAndDelete({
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

  await Audits.create({
    member: user.username,
    action: 'Deleted Power Level',
    other: powerLevel.name,
  });

  return {
    message: `Power level ${powerLevel.name} deleted successfully`,
    powerLevel,
  };
});
