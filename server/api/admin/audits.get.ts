import type { FilterQuery } from 'mongoose';
import { Audits } from '~~/server/models';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);
  if (!user)
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized',
      message: 'You must be logged in to access this resource',
    });

  const query = getQuery(event);
  const search = (query.search as string)?.trim() || null;
  const page = Math.max(parseInt(query.page as string) || 1, 1);
  const limit = Math.min(
    Math.max(parseInt(query.limit as string) || 0, 0),
    100,
  );

  const searchConditions: FilterQuery<Audit>[] = [];
  if (search) {
    const directIndexes = Object.entries(Audits.schema.paths)
      .filter(([__buildAssetsURL, path]) => path.options?.index)
      .map(([field]) => field);

    const compoundIndexes = Audits.schema
      .indexes()
      .map(([fields]) => Object.keys(fields))
      .flat();

    const indexableFields = Array.from(
      new Set([...directIndexes, ...compoundIndexes]),
    );

    // Escape special regex characters
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (indexableFields.length > 0)
      for (const field of indexableFields)
        searchConditions.push({
          [field]: { $regex: escapedSearch, $options: 'i' },
        });
  }

  const searchQuery = searchConditions.length ? { $or: searchConditions } : {};

  const findQuery = Audits.find(searchQuery);

  if (limit > 0) {
    const skip = (page - 1) * limit;
    findQuery.skip(skip).limit(limit);
  }

  const [audits, totalAudits] = await Promise.all([
    findQuery.lean<Audit[]>().exec(),
    Audits.countDocuments(searchQuery).exec(),
  ]);

  if (!audits || audits.length === 0)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'No audits found',
    });

  return {
    items: audits,
    pagination:
      limit > 0
        ? {
            page,
            limit,
            totalItems: totalAudits,
            totalPages: Math.ceil(totalAudits / limit),
            hasNextPage: page * limit < totalAudits,
            hasPrevPage: page > 1,
          }
        : null,
  } satisfies PaginatedResult<Audit>;
});
