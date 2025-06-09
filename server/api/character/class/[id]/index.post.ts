import { ClassModel, Audits } from '~~/server/models';
import { classSchema } from '~~/shared/zod';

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

  const result = classSchema.safeParse(await readBody<CharacterClass>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Invalid class data',
      data: z.treeifyError(result.error),
    });

  const { subclasses, ...body } = result.data;

  const cls = await ClassModel.findOneAndUpdate(
    { $or: idOrNameQuery(id, 'name') },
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
