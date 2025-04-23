import { Users } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const id = event.context.params?.user;
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'User ID is required',
    });

  const isMe = id?.toLowerCase() === 'me';

  const session = await getUserSession(event);

  if (isMe && !session?.user)
    // TODO: Later just send a redirect to login page.
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: 'You do not have permission to access this resource',
    });

  const user = await Users.findOne({
    ...(isMe
      ? { $or: [{ _id: session.user!.id }, { name: session.user!.name }] }
      : { $or: [{ _id: id }, { name: id }] }),
  })
    .select('-credentials -oauth')
    .lean<User>()
    .exec();

  if (!user)
    // Shouldn't happen if isMe, as global middleware ensures user exists
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'User not found',
    });

  return user;
});
