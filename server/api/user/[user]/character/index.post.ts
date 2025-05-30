import { Audits } from '~~/server/models';
import { characterSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = await resolveUser(event);
  const { user: sessionUser } = session!;

  const result = characterSchema.safeParse(await readBody<Character>(event));

  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid character data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;

  // No check for duplicates. Sometimes they might make a copy for testing or prototyping.
  user!.characters.push(body);

  await user!.save();

  if (!isSelf) {
    const { first, last } = body.name;

    await Audits.create({
      member: sessionUser!.name,
      action: `Added Character to ${user!._id}`,
      other: `${first}${last ? ` ${last}` : ''}`,
    });
  }

  return body;
});
