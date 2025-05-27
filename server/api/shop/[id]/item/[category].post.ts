import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = event.context.params?.id;
  // Category is technically optional, but will be set
  // to Uncategorized on front-end before calling this route.
  const category = event.context.params?.category;

  if (!id || !category) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Shop ID/Name and Category Name are required.',
    });
  }

  const body = await readBody<Item>(event);

  const shop = await ShopModel.findOne({
    $and: [{ $or: idOrNameQuery(id, 'name') }, { 'category.name': category }],
  });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${id}" or Category "${category}" not found.`,
    });

  const categoryToUpdate = shop.inventory.find((cat) => cat.name === category);
  if (!categoryToUpdate)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Category "${category}" not found in shop "${id}".`,
    });

  categoryToUpdate.items.push(body);

  await shop.save();

  await Audits.create({
    member: user.name,
    action: 'Created Item',
    other: body.name,
  });

  return {
    message: `Item "${body.name}" added to category "${category}" in shop "${id}".`,
    item: body,
  };
});
