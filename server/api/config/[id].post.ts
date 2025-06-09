import { Audits, ConfigModel } from '~~/server/models';
import { configSettingSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Configuration Name or ID is required.',
    });

  const result = configSettingSchema.safeParse(
    await readBody<ConfigSetting>(event),
  );
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid configuration data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;

  const config = await ConfigModel.findOneAndUpdate(
    { $or: idOrNameQuery(id, 'name') },
    body,
    {
      new: true,
    },
  )
    .lean<ConfigSetting>()
    .exec();

  if (!config)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Configuration "${id}" not found.`,
    });

  await Audits.create({
    member: user.name,
    action: `Updated Configuration ${config._id}`,
    other: body.name ?? config.name,
  });

  return { success: true, config };
});
