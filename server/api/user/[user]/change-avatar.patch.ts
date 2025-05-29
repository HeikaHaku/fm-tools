import { avatar } from '~~/shared/zod-helpers';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = await resolveUser(event);
  const { user: sessionUser } = session!;

  if (!sessionUser)
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized',
      message: 'You must be logged in to change your avatar',
    });

  if (!user)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'User not found',
    });

  if (!isSelf)
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: "You do not have permission to change this user's avatar",
    });

  const result = avatar.safeParse(
    (await readBody<{ avatar: string }>(event)).avatar,
  );
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid avatar data',
      data: z.treeifyError(result.error),
    });

  const newAvatar = result.data;
  if (newAvatar === user!.avatar)
    return createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Avatar is the same as current avatar',
    });

  user.avatar = newAvatar;

  await user.save();

  return {
    success: true,
    message: 'Avatar changed successfully',
  };
});
