import { ClassModel } from '~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const id = event.context.params?.id;
  const subclass = event.context.params?.subclass;
  if (!id || !subclass)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Class and subclass are required',
    });

  const cls = await ClassModel.findOne({
    $or: [{ _id: id }, { name: id }],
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

  return cls.subclasses[index];
});
