import { ClassModel, Audits } from '~~/server/models';
import { subclassSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Class is required',
    });

  const result = subclassSchema.safeParse(await readBody(event));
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

  if (!cls.subclasses) {
    cls.subclasses = [body];
  } else {
    const subclassIndex = cls.subclasses.findIndex(
      (sub) => sub.name === body.name,
    );
    if (subclassIndex !== -1) cls.subclasses.splice(subclassIndex, 1, body);
    else cls.subclasses.push(body);
  }

  await cls.save();

  await Audits.create({
    member: user.name,
    action: `Created Subclass for Class: ${cls.name}`,
    other: body.name,
  });

  return { class: cls.toObject(), subclass: body };
});
