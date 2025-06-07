import { ClassModel, Audits } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  const subclass = getRouterParam(event, 'subclass', { decode: true });

  if (!id || !subclass)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Class and subclass are required',
    });

  const cls = await ClassModel.findOne({
    $or: idOrNameQuery(id, 'name'),
  }).exec();
  if (!cls)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Class ${id} not found`,
    });

  if (!cls.subclasses || cls.subclasses.length === 0)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Class ${id} has no subclasses`,
    });

  const index = cls.subclasses.findIndex(
    (sub) =>
      sub.name.toLowerCase() === subclass.toLowerCase() ||
      sub._id!.toString() === subclass,
  );
  if (index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Subclass ${subclass} not found`,
    });

  const [deleted] = cls.subclasses.splice(index, 1);

  await cls.save();

  await Audits.create({
    member: user.name,
    action: `Deleted Subclass for Class: ${cls.name}`,
    other: deleted!.name,
  });

  return deleted;
});
