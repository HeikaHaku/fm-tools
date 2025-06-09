import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';
import { categorySchema } from '~~/shared/zod-helpers';

const categorySchemaWithId = categorySchema.extend({
  _id: z.string(),
});

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  // Old name or id of the category to update
  const category = getRouterParam(event, 'category', { decode: true });

  if (!id || !category)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Shop ID and category are required',
    });

  const result = categorySchemaWithId.safeParse(
    await readBody<Category>(event),
  );
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid category data',
      data: z.treeifyError(result.error),
    });

  const { items, ...body } = result.data;

  if (!body.name)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: `Unable to update category "${category}" in shop "${id}". Name is required.`,
    });

  const shop = await ShopModel.findOne({
    $and: [
      { $or: idOrNameQuery(id, 'name') },
      { $or: idOrNameQuery(category, 'name', 'categories') },
    ],
  }).exec();

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${id}" or Category "${category}" not found.`,
    });

  if (
    shop.categories.some(
      (cat) => cat.name === body.name && cat._id !== category,
    )
  )
    throw createError({
      statusCode: 409,
      statusMessage: 'Conflict',
      message: `Category "${body.name}" already exists in shop "${id}".`,
    });

  // Guaranteed not -1 by above shop query
  const index = shop.categories.findIndex(
    (cat) => cat.name === category || cat._id!.toString() === category,
  );

  // Preserve category items, since they were removed from body
  // as modifying category items is not allowed in this route.
  shop.categories.splice(index, 1, {
    ...shop.categories[index],
    ...body,
  } as Category);

  await shop.save();

  await Audits.create({
    member: user.name,
    action: 'Updated Category',
    other: category,
  });

  return {
    message: `Category "${category}" updated to "${body.name}" in shop "${id}".`,
  };
});
