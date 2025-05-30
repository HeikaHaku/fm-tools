import type { FilterQuery, PipelineStage } from 'mongoose';
import ShopModel from '~~/server/models/shop';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await getUserSession(event);

  const isStaff = user?.role && user.role !== 'Member';

  const query = getQuery(event);
  const search = (query.search as string)?.trim() || null;
  const page = Math.max(parseInt(query.page as string) || 1, 1);
  const limit = Math.min(
    Math.max(parseInt(query.limit as string) || 0, 0),
    100,
  );

  const searchConditions: FilterQuery<Shop>[] = [];
  if (search) {
    const directIndexes = Object.entries(ShopModel.schema.paths)
      .filter(([__buildAssetsURL, path]) => path.options?.index)
      .map(([field]) => field);

    const compoundIndexes = ShopModel.schema
      .indexes()
      .map(([fields]) => Object.keys(fields))
      .flat();

    const indexableFields = Array.from(
      new Set([...directIndexes, ...compoundIndexes]),
    );

    if (indexableFields.length > 0)
      for (const field of indexableFields) {
        // Escape metacharacters so the query is treated as a plain substring.
        const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        searchConditions.push({ [field]: { $regex: escaped, $options: 'i' } });
      }
  }

  const matchQuery: FilterQuery<Shop> = {
    ...(searchConditions.length ? { $or: searchConditions } : {}),
    ...(isStaff ? {} : { hidden: false }),
  };

  const pipeline: PipelineStage[] = [{ $match: matchQuery }];

  if (!isStaff) {
    pipeline.push({
      $addFields: {
        currency: { $ifNull: ['$currency', 'Bits'] },
        categories: {
          $map: {
            input: {
              $filter: {
                input: '$categories',
                as: 'cat',
                cond: { $ne: ['$$cat.hidden', true] },
              },
            },
            as: 'cat',
            in: {
              $mergeObjects: [
                '$$cat',
                {
                  items: {
                    $filter: {
                      input: '$$cat.items',
                      as: 'item',
                      cond: { $ne: ['$$item.hidden', true] },
                    },
                  },
                },
              ],
            },
          },
        },
      },
    });
  }

  // const findQuery = ShopModel.find({
  //   ...searchQuery,
  //   ...(isStaff ? {} : { hidden: false }),
  // });

  // if (limit > 0) {
  //   const skip = (page - 1) * limit;
  //   findQuery.skip(skip).limit(limit);
  // }

  // const [shops, totalItems] = await Promise.all([
  //   findQuery.lean<Shop[]>({ defaults: true }).exec(),
  //   ShopModel.countDocuments(searchQuery).exec(),
  // ]);

  if (limit > 0) {
    const skip = (page - 1) * limit;
    pipeline.push({ $skip: skip }, { $limit: limit });
  }

  const [shops, totalItems] = await Promise.all([
    ShopModel.aggregate<Shop>(pipeline).exec(),
    ShopModel.countDocuments(matchQuery).exec(),
  ]);

  if (!shops || shops.length === 0)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'No shops found',
    });

  return {
    items: shops,
    pagination:
      limit > 0
        ? {
            page,
            limit,
            totalItems,
            totalPages: Math.ceil(totalItems / limit),
            hasNextPage: page * limit < totalItems,
            hasPrevPage: page > 1,
          }
        : null,
  };
});
