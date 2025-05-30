import type { PipelineStage } from 'mongoose';
import { Users } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const query = getQuery(event);
  const isStaff = query.staff === 'true';

  const page = Math.max(parseInt(query.page as string) || 1, 1);
  const limit = Math.min(
    Math.max(parseInt(query.limit as string) || 0, 0),
    100,
  );
  const skip = (page - 1) * limit;
  const paginationEnabled = limit > 0;

  const pipeline: PipelineStage[] = [
    ...(isStaff ? [{ $match: { role: { $ne: 'Member' } } }] : []),
    {
      $project: {
        name: 1,
        avatar: 1,
        role: 1,
        characterCount: {
          $sum: {
            $map: {
              input: '$characters',
              as: 'char',
              in: {
                $add: [
                  1, // Count the character itself
                  { $size: { $ifNull: ['$$char.partners', []] } }, // Count partners
                ],
              },
            },
          },
        },
      },
    },
    { $sort: { created: -1 } }, // Sort by creation date, most recent first
    ...(paginationEnabled ? [{ $skip: skip }, { $limit: limit }] : []),
  ];

  const users = await Users.aggregate<UserStat>(pipeline).exec();

  let pagination: PaginatedResult<UserStat>['pagination'] = null;

  if (paginationEnabled) {
    const totalUsers = await Users.countDocuments(
      isStaff ? { role: { $ne: 'Member' } } : {},
    ).exec();
    const totalPages = Math.ceil(totalUsers / limit);

    pagination = {
      page,
      limit,
      totalItems: totalUsers,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };
  }

  if (!users || users.length === 0)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: users ? 'No users found' : 'Failed to fetch users',
    });

  return { items: users, pagination } satisfies PaginatedResult<UserStat>;
});
