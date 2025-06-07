import { ClassModel, Audits } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'ID is required',
    });

  const cls = await ClassModel.findOneAndDelete({
    $or: idOrNameQuery(id, 'name'),
  })
    .lean<CharacterClass>()
    .exec();

  if (!cls)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Class ${id} not found`,
    });

  await Audits.create({
    member: user.name,
    action:
      cls.subclasses && cls.subclasses.length
        ? 'Deleted Class with Subclasses'
        : 'Deleted Class',
    other: cls.name,
  });

  return cls;
});
