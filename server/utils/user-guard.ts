import type { UserSession } from '#auth-utils';
import type { Document } from 'mongoose';
import { type UserDocument, Users } from '~~/server/models';
import type { H3Event } from 'h3';

export async function resolveUser(event: H3Event) {
  await connectMongoose();

  const userId = getRouterParam(event, 'user', { decode: true });
  if (!userId)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'User ID is required',
    });

  // It's also "you" if the id matches your session, but if your
  // id is being passed, it's from admin tools, so you still
  // need admin permission
  const isSelf = userId?.toLowerCase() === 'me';

  let user: (Document<unknown, unknown, User> & UserDocument) | null = null;
  let session: UserSession | null = null;
  if (isSelf) {
    session = await requireUserSession(event);
    const { user: sessionUser } = session;
    if (!sessionUser)
      throw createError({
        statusCode: 403,
        statusMessage: 'Forbidden',
        message: 'You do not have permission to access this resource',
      });

    user = await Users.findOne({
      $or: idOrNameQuery(sessionUser.id, 'name'),
    }).exec();
  } else {
    session = await requireRole('Admin', event);
    if (!session.user)
      throw createError({
        statusCode: 403,
        statusMessage: 'Forbidden',
        message: 'You do not have permission to access this resource',
      });

    user = await Users.findOne({
      $or: idOrNameQuery(userId, 'name'),
    }).exec();
  }

  if (!user)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'User not found',
    });

  return { user, session, isSelf };
}
