import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  const category = getRouterParam(event, 'category', { decode: true });

  const query = getQuery(event);
  const preserveItems = query.preserveItems === 'true';

  // Don't allow deleting uncategorized or 'all' categories. Those are reserved.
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
    $and: [{ $or: idOrNameQuery(id, 'name') }, { 'categories.name': category }],
  });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${id}" or Category "${category}" not found.`,
    });

  const index = shop.categories.findIndex((cat) => cat.name === category);
  if (index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Category "${category}" not found in shop "${id}".`,
    });

  const [deleted] = shop.categories.splice(index, 1);

  if (preserveItems) {
    const uncategorized = shop.categories.find(
      (cat) => cat.name === 'Uncategorized',
    );

    if (uncategorized) {
      uncategorized.items.push(...deleted!.items);
    } else {
      shop.categories.push({
        name: 'Uncategorized',
        items: deleted!.items,
      });
    }
  }

  await shop.save();

  await Audits.create({
    member: user.name,
    action: 'Deleted Category',
    other: category,
  });

  return {
    message: `Category "${category}" deleted in shop "${id}"${preserveItems ? ' and items moved to Uncategorized' : ' and items deleted'}.`,
  };
});
