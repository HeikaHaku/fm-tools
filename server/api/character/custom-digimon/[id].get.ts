import { CustomDigimonModel } from '~~/server/models';

// Is this even necessary?
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id', { decode: true });

  const customDigimon = await CustomDigimonModel.findById(id)
    .populate('creator', 'name')
    .lean<CustomDigimon>()
    .exec();

  if (!customDigimon)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Custom Digimon not found',
    });

  customDigimon.creator =
    (customDigimon.creator as unknown as { name: string })?.name ?? 'Guest';

  return customDigimon;
});
