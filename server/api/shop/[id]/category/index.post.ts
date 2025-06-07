import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';
import { categorySchema } from '~~/shared/zod-helpers';

const createCategorySchema = categorySchema.extend({
  name: z
    .string()
    .trim()
    .min(1, { error: 'A name must be provided' })
    // Don't allow creating 'uncategorized' or 'all' categories. Those are reserved.
    .regex(/^(?!all|uncategorized$).+/i, {
      error: 'Category name cannot be "all" or "uncategorized".',
    }),
});

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  const result = createCategorySchema.safeParse(
    await readBody<Category>(event),
  );

  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid category data',
      data: z.treeifyError(result.error),
    });

  const category = result.data;

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Shop ID must be provided.',
    });
  }

  const shop = await ShopModel.findOne({
    $or: idOrNameQuery(id, 'name'),
  });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${id}" not found.`,
    });

  if (shop.categories.some((cat) => cat.name === category.name))
    throw createError({
      statusCode: 409,
      statusMessage: 'Conflict',
      message: `Category "${category.name}" already exists in shop "${id}".`,
    });

  shop.categories.push({
    ...category,
    items: [], // Don't allow items to be added here, they must be added via the item route
    // so we make sure it's empty, even if somehow the client sends items.
  });

  await shop.save();

  await Audits.create({
    member: user.name,
    action: 'Created Category',
    other: category.name,
  });

  return {
    message: `Category "${category.name}" created in shop "${id}".`,
  };
});
