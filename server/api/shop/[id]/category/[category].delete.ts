import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = event.context.params?.id;
  const category = event.context.params?.category;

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
    $and: [
      { $or: [{ _id: id, name: id }] },
      { 'inventory.category': category },
    ],
  });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${id}" or Category "${category}" not found.`,
    });

  const index = shop.inventory.findIndex((inv) => inv.category === category);
  if (index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Category "${category}" not found in shop "${id}".`,
    });

  const [deleted] = shop.inventory.splice(index, 1);

  if (preserveItems) {
    const uncategorized = shop.inventory.find(
      (inv) => inv.category === 'Uncategorized',
    );

    if (uncategorized) {
      uncategorized.items.push(...deleted!.items);
    } else {
      shop.inventory.push({
        category: 'Uncategorized',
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
    message: `Category "${category}" deleted in shop "${id}"${preserveItems ? ' and items deleted' : ' and items moved to Uncategorized'}.`,
  };
});
