import crypto from 'crypto';
import Users from '~~/server/models/user';
import MagicTokens, { hashToken } from '~~/server/models/magic';
import { email as emailValidator } from '~~/shared/zod-helpers';

// const TOKEN_EXPIRY_MINUTES = 60;

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const body = await readBody<{ email: string }>(event);

  const {
    success,
    data: email,
    error,
  } = emailValidator.trim().toLowerCase().safeParse(body.email);
  if (!success)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: z.treeifyError(error).errors.join(', '),
    });

  const exists = await MagicTokens.exists({ email });
  if (exists)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'A magic link has already been sent to this email address.',
    });

  const user = await Users.findOne({ email });

  if (!user) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'User not found',
    });
  }

  const rawToken = crypto.randomUUID();
  const token = hashToken(rawToken);

  await MagicTokens.create({
    token,
    email,
    used: false,
  });

  /*
const { public: { baseUrl } } = useRuntimeConfig();
const magicLink = `${baseUrl}/auth/magic?token=${rawToken}`;

runtimeConfig: {
  public: {
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  },
}
  */

  const magicLink = `${process.env.BASE_URL || 'http://localhost:3000'}/auth/magic?token=${rawToken}`;

  // TODO: Wire up email sender
  console.log(`[Magic Link] Send to ${email}: ${magicLink}`);

  return { success: true };
});
