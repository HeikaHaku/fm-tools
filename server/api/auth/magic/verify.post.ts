import MagicTokens, { hashToken } from '~~/server/models/magic';
import Users from '~~/server/models/user';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const token = await readBody<string>(event);

  if (!token || typeof token !== 'string')
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Missing or invalid token.',
    });

  const hashed = hashToken(token);
  const magic = await MagicTokens.findOne({
    token: hashed,
    used: false,
  }).exec();

  if (!magic)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'This magic link is invalid, expired, or already used.',
    });

  const user = await Users.findOne({
    email: magic.email,
  }).exec();

  if (!user)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'User not found.',
    });

  magic.used = true;
  await magic.save();

  if (magic.type === 'change-email') {
    if (!magic.meta?.newEmail)
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: 'A new email address is required to change your email.',
      });

    user.email = magic.meta.newEmail;
    await user.save();
  }

  await setUserSession(event, {
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
    loggedInAt: Date.now(),
    expiresAt: Date.now() + 1_000 * 60 * 60 * 24 * 7, // 7 days
  });

  return { success: true, message: 'Verification successful. Redirecting...' };
});
