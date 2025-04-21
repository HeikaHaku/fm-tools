import ShopModel from '~/server/models/shop';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const shopId = event.context.params?.shopId;
  const category = event.context.params?.category;

  // Don't allow creating uncategorized or 'all' categories. Those are reserved.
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
    $or: [{ _id: shopId }, { name: shopId }],
  });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${shopId}" not found.`,
    });

  if (shop.inventory.some((inv) => inv.category === category))
    throw createError({
      statusCode: 409,
      statusMessage: 'Conflict',
      message: `Category "${category}" already exists in shop "${shopId}".`,
    });

  shop.inventory.push({
    category,
    items: [],
  });

  await shop.save();

  await Audits.create({
    member: user.username,
    action: 'Created Category',
    other: category,
  });

  return {
    message: `Category "${category}" created in shop "${shopId}".`,
  };
});
