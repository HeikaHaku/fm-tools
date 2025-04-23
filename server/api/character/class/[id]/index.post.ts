import { ClassModel, Audits } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = event.context.params?.id;
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'ID is required',
    });

  const body = await readBody<CharacterClass>(event);

  const cls = await ClassModel.findOneAndUpdate(
    { $or: [{ _id: id }, { name: id }] },
    body,
    {
      new: true,
    },
  )
    .lean<CharacterClass>()
    .exec();

  if (!cls)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Class not found',
    });

  await Audits.create({
    member: user.name,
    action: 'Updated Class',
    other: cls.name,
  });

  return cls;
});
