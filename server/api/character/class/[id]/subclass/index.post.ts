import { ClassModel, Audits } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = event.context.params?.id;
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Class is required',
    });

  const body = await readBody<CharacterSubclass>(event);
  const cls = await ClassModel.findOne({
    $or: [{ _id: id }, { name: id }],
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
