import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  const category = getRouterParam(event, 'category', { decode: true });

  // Don't allow creating uncategorized or 'all' categories. Those are reserved.
  if (
    !id ||
    !category ||
    ['all', 'uncategorized'].includes(category.toLowerCase())
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Shop ID and category are required.',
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

  if (shop.categories.some((cat) => cat.name === category))
    throw createError({
      statusCode: 409,
      statusMessage: 'Conflict',
      message: `Category "${category}" already exists in shop "${id}".`,
    });

  shop.categories.push({
    name: category,
    items: [],
  });

  await shop.save();

  await Audits.create({
    member: user.name,
    action: 'Created Category',
    other: category,
  });

  return {
    message: `Category "${category}" created in shop "${id}".`,
  };
});
