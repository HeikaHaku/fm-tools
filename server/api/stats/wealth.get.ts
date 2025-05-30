import type { PipelineStage } from 'mongoose';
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
  const skip = (page - 1) * limit;
  const paginationEnabled = limit > 0;

  const pipeline: PipelineStage[] = [
    { $project: { name: 1, currencies: 1 } },
    ...(currency
      ? [{ $sort: { [`currencies.${currency}`]: -1 as const } }]
      : [
          {
            $addFields: {
              totalCurrency: {
                $reduce: {
                  input: { $objectToArray: '$currencies' },
                  initialValue: 0,
                  in: { $add: ['$$value', '$$this.v'] },
                },
              },
            },
          },
          { $sort: { totalCurrency: -1 as const } },
        ]),
    ...(paginationEnabled ? [{ $skip: skip }, { $limit: limit }] : []),
  ];

  const users = await Users.aggregate<WealthStat>(pipeline).exec();

  let pagination: PaginatedResult<WealthStat>['pagination'] = null;

  if (paginationEnabled) {
    const totalUsers = await Users.countDocuments().exec();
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

  return { items: users, pagination } satisfies PaginatedResult<WealthStat>;
});
