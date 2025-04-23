import { Users } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const query = getQuery(event);
  const currency = query.currency as Currency | undefined;
  const page = Math.max(parseInt(query.page as string) || 1, 1);
  const limit = Math.min(
    Math.max(parseInt(query.limit as string) || 0, 0),
    100,
  );

  const usersByCurr: {
    [key in Currency]?: {
      users: User[];
      pagination?: {
        page: number;
        limit: number;
        totalUsers: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
      };
    };
  } = {};

  const allUsers = Users.countDocuments().exec();

  for (const curr of runtimeTypes.Currency) {
    if (currency && currency !== curr) continue;

    const findQuery = Users.find()
      .select('-credentials -oauth')
      .sort({ [`currencies.${curr}`]: -1 });

    if (limit > 0) {
      const skip = (page - 1) * limit;
      findQuery.skip(skip).limit(limit);
    }

    const [users, totalUsers] = await Promise.all([
      findQuery.lean<User[]>().exec(),
      allUsers,
    ]);

    usersByCurr[curr as Currency] = {
      users,
      pagination:
        limit > 0
          ? {
              page,
              limit,
              totalUsers,
              totalPages: Math.ceil(totalUsers / limit),
              hasNextPage: page * limit < totalUsers,
              hasPrevPage: page > 1,
            }
          : undefined,
    };
  }

  return usersByCurr;
});
