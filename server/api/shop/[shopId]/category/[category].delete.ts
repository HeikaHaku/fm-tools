import ShopModel from '~/server/models/shop';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const shopId = event.context.params?.shopId;
  const category = event.context.params?.category;

  const query = getQuery(event);
  const deleteItems = query.deleteItems === 'true';

  // Don't allow deleting uncategorized or 'all' categories. Those are reserved.
  if (
    !shopId ||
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
      { $or: [{ _id: shopId, name: shopId }] },
      { 'inventory.category': category },
    ],
  });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${shopId}" or Category "${category}" not found.`,
    });

  const index = shop.inventory.findIndex((inv) => inv.category === category);
  if (index === -1)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Category "${category}" not found in shop "${shopId}".`,
    });

  const deleted = shop.inventory.splice(index, 1);

  if (!deleteItems) {
    const uncategorized = shop.inventory.find(
      (inv) => inv.category === 'Uncategorized',
    );

    if (uncategorized) {
      uncategorized.items.push(...deleted[0].items);
    } else {
      shop.inventory.push({
        category: 'Uncategorized',
        items: deleted[0].items,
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
    message: `Category "${category}" deleted in shop "${shopId}"${deleteItems ? ' and items deleted' : ' and items moved to Uncategorized'}.`,
  };
});
