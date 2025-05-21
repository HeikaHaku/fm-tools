import type { FilterQuery } from 'mongoose';
import ShopModel from '~~/server/models/shop';

export default defineEventHandler(async (event) => {
  await connectMongoose();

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
      for (const field of indexableFields)
        searchConditions.push({ [field]: { $regex: search, $options: 'i' } });
  }

  const searchQuery = searchConditions.length ? { $or: searchConditions } : {};

  const findQuery = ShopModel.find(searchQuery);

  if (limit > 0) {
    const skip = (page - 1) * limit;
    findQuery.skip(skip).limit(limit);
  }

  const [shops, totalItems] = await Promise.all([
    findQuery.lean<Shop[]>({ defaults: true }).exec(),
    ShopModel.countDocuments(searchQuery).exec(),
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
