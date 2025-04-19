import PowerLevelModel from '~/server/models/powerLevel';

export default defineEventHandler(async (event) => {
  // TODO: Auth check, Role check, Audit
  await connectMongoose();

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
  });
  if (!powerLevel)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Power level not found',
    });

  return {
    message: `Power level ${powerLevel.name} deleted successfully`,
    powerLevel,
  };
});
