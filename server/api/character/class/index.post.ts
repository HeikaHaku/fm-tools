import ClassModel from '~~/server/models/class';
import Audits from '~~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const body = await readBody<CharacterClass>(event);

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
