import ClassModel from '~~/server/models/class';
import Audits from '~~/server/models/audit';
import { classSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const result = classSchema.safeParse(await readBody<CharacterClass>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Invalid class data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;

  const cls = await ClassModel.create<CharacterClass>(body);

  if (!cls) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: `Failed to create class: ${body.name}`,
    });
  }

  await Audits.create({
    member: user.name,
    action: 'Created Class',
    other: cls.name,
  });

  return cls;
});
