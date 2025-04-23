import { Users } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const staff = getQuery(event).staff === 'true';

  const users = await Users.find(staff ? { role: { $ne: 'Member' } } : {})
    .select('-credentials -oauth')
    .sort({ name: 1 })
    .collation({ locale: 'en', strength: 1 })
    .lean<User[]>()
    .exec();

  if (!users || users.length === 0) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'No users found',
    });
  }

  return users;
});
