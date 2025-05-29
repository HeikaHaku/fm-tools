import Users from '~~/server/models/user';

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event);

  if (!session?.user || !session.expiresAt) return;

  // Check if user still exists
  await connectMongoose();

  const exists = await Users.exists({ _id: session.user.id });
  if (!exists) {
    await clearUserSession(event);
    return;
    // throw createError({
    //   statusCode: 401,
    //   statusMessage: 'Unauthorized',
    //   message: 'User not found. Please log in again.',
    // });
  }

  const now = Date.now();
  const expires = new Date(session.expiresAt).getTime();

  if (now > expires) {
    await clearUserSession(event);
    return;
    // throw createError({
    //   statusCode: 401,
    //   statusMessage: 'Unauthorized',
    //   message: 'Session expired. Please log in again.',
    // });
  }

  // Optional: Refresh session expiration time
  const SEVEN_DAYS_MS = 1_000 * 60 * 60 * 24 * 7; // 7 days
  session.expiresAt = new Date(now + SEVEN_DAYS_MS);
});
