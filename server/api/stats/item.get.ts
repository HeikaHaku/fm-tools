import { Users } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const query = getQuery(event);
  const page = Math.max(parseInt(query.page as string) || 1, 1);
  const limit = Math.min(
    Math.max(parseInt(query.limit as string) || 0, 0),
    100,
  );
  const skip = (page - 1) * limit;
  const paginationEnabled = limit > 0;

  const items = await Users.aggregate<InventoryStat>([
    { $unwind: '$characters' },
    { $unwind: '$characters.inventory' },
    { $unwind: '$characters.inventory.price.adjusted' },
    {
      $match: {
        'characters.inventory.name': { $ne: 'Energy Point' },
      },
    },
    {
      $group: {
        _id: '$characters.inventory.name',
        count: { $sum: '$characters.inventory.price.adjusted.quantity' },
      },
    },
    { $sort: { count: -1 } }, // Most poular at the top
    ...(paginationEnabled ? [{ $skip: skip }, { $limit: limit }] : []),
    {
      $project: {
        _id: 0,
        name: '$_id',
        count: 1,
      },
    },
  ]).exec();

  let pagination: PaginatedResult<InventoryStat>['pagination'] = null;

  if (paginationEnabled) {
    const total = await Users.aggregate<{ total: number }>([
      { $unwind: '$characters' },
      { $unwind: '$characters.inventory' },
      { $unwind: '$characters.inventory.price.adjusted' },
      {
        $match: {
          'characters.inventory.name': { $ne: 'Energy Point' },
        },
      },
      {
        $group: {
          _id: '$characters.inventory.name',
        },
      },
      { $count: 'total' },
    ]).exec();

    const totalItems = total[0]?.total || 0;
    const totalPages = Math.ceil(totalItems / limit);

    pagination = {
      page,
      limit,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };
  }

  const result = {
    items,
    pagination,
  };

  return result;
});
