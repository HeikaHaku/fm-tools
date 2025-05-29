import { ConfigModel } from '~~/server/models';

export default defineEventHandler(async () => {
  await connectMongoose();

  const configs = await ConfigModel.find().lean<ConfigSetting[]>().exec();
  if (!configs.length) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Configuration not found.',
    });
  }

  return configs;
});
