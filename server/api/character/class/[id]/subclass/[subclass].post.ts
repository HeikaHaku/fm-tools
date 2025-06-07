import { ClassModel, Audits } from '~~/server/models';
import { subclassSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  const subclass = getRouterParam(event, 'subclass', { decode: true });
  if (!id || !subclass)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Class and Subclass are required',
    });

  const result = subclassSchema.safeParse(
    await readBody<CharacterSubclass>(event),
  );
  if (!result.success)
    return createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Invalid subclass data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;
  const cls = await ClassModel.findOne({
    $or: idOrNameQuery(id, 'name'),
  }).exec();

  if (!cls)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Class ${id} not found`,
    });

  // If you're on the update route, this case should never happen.
  if (!cls.subclasses)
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

  Object.assign(cls.subclasses[index]!, body);

  await cls.save();

  await Audits.create({
    member: user.name,
    action: `Updated Subclass for Class: ${cls.name}`,
    other: body.name,
  });

  return { class: cls.toObject(), subclass: body };
});
