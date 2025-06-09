import { Users } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const id = getRouterParam(event, 'user', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'User ID is required',
    });

  const isMe = id?.toLowerCase() === 'me';

  const session = await getUserSession(event);

  const isStaff =
    runtimeTypes.RoleType.indexOf(session?.user?.role || 'Member') > 0;

  if (isMe && !session?.user)
    // TODO: Later just send a redirect to login page.
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: 'You do not have permission to access this resource',
    });

  const fields = ['-credentials', '-oauth'];
  if (!isMe && !isStaff) fields.push('-email');

  const user = await Users.findOne({
    $or: idOrNameQuery(isMe ? session.user!.id : id, 'name'),
  })
    .select(fields.join(' '))
    .lean<User>()
    .exec();

  if (!user)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'User not found',
    });

  return user;
});
