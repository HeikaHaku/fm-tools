import type { FilterQuery } from 'mongoose';
import { CustomDigimonModel, Users } from '~~/server/models';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const { user, search } = query as {
    user?: string;
    search?: string;
  };

  const page = Math.max(parseInt(query.page as string) || 1, 1);
  const limit = Math.min(
    Math.max(parseInt(query.limit as string) || 0, 0),
    100,
  );

  const searchConditions: FilterQuery<CustomDigimon>[] = [];
  if (search) {
    const directIndexes = Object.entries(CustomDigimonModel.schema.paths)
      .filter(([__buildAssetsURL, path]) => path.options?.index)
      .map(([field]) => field);

    const compoundIndexes = CustomDigimonModel.schema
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

  let searchQuery: FilterQuery<CustomDigimon>;

  if (user) {
    if (user === 'me') {
      const session = await getUserSession(event);
      if (!session?.user?.id)
        throw createError({
          statusCode: 401,
          statusMessage: 'Unauthorized',
          message: 'You must be logged in to access this resource',
        });
      searchQuery = {
        $and: [
          { creator: session.user.id },
          searchConditions.length ? { $or: searchConditions } : {},
        ],
      };
    } else {
      const userData = await Users.findOne({
        $or: [{ _id: user }, { name: user }],
      })
        .lean<User>()
        .exec();
      if (!userData)
        throw createError({
          statusCode: 404,
          statusMessage: 'Not Found',
          message: 'User not found',
        });
      searchQuery = {
        $and: [
          { creator: userData._id! },
          searchConditions.length ? { $or: searchConditions } : {},
        ],
      };
    }
  } else searchQuery = searchConditions.length ? { $or: searchConditions } : {};

  const findQuery = CustomDigimonModel.find(searchQuery);

  if (limit > 0) {
    const skip = (page - 1) * limit;
    findQuery.skip(skip).limit(limit);
  }

  const [customDigimon, totalCustomDigimon] = await Promise.all([
    findQuery.populate('creator', 'name').lean<CustomDigimon[]>().exec(),
    CustomDigimonModel.countDocuments(searchQuery).exec(),
  ]);

  if (!customDigimon || customDigimon.length === 0)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'No custom digimon found',
    });

  return {
    items: customDigimon.map((d) => {
      if (user === 'me') {
        delete d.creator;
        return d;
      } else
        return {
          ...d,
          creator:
            (d.creator as unknown as { _id: string; name: string })?.name ??
            'Guest',
        };
    }),
    pagination:
      limit > 0
        ? {
            page,
            limit,
            totalItems: totalCustomDigimon,
            totalPages: Math.ceil(totalCustomDigimon / limit),
            hasNextPage: page * limit < totalCustomDigimon,
            hasPrevPage: page > 1,
          }
        : null,
  };
});
