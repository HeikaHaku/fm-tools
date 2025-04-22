import { Users } from '~/server/models';

export default defineEventHandler(async () => {
  await connectMongoose();

  const users = await Users.find()
    .select('-credentials -oauth')
    .sort({ name: 1 })
    .collation({ locale: 'en', strength: 1 })
    .lean<User[]>()
    .exec();

  if (!users) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'No users found',
    });
  }

  return users;
});
