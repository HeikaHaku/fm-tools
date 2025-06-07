import { ConfigModel } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const id = getRouterParam(event, 'id', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Configuration Name or ID is required.',
    });

  const config = await ConfigModel.findOne({ $or: idOrNameQuery(id, 'name') })
    .lean<ConfigSetting>()
    .exec();

  if (!config)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Configuration "${id}" not found.`,
    });

  return config;
});
