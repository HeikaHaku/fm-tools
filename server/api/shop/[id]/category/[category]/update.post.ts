import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = event.context.params?.id;
  const category = event.context.params?.category;

  if (!id || !category)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Shop ID and category are required',
    });

  const { name } = (await readBody(event)) as { name: string };
  if (!name)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: `Unable to update category "${category}" in shop "${id}". New name is required.`,
    });

  const shop = await ShopModel.findOne({
    $and: [
      { $or: [{ _id: id }, { name: id }] },
      { 'inventory.category': category },
    ],
  });

  if (!shop)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Shop "${id}" or category "${category}" not found.`,
    });

  if (shop.inventory.some((inv) => inv.category === name))
    throw createError({
      statusCode: 409,
      statusMessage: 'Conflict',
      message: `Category "${name}" already exists in shop "${id}".`,
    });

  shop.inventory.find((inv) => inv.category === category)!.category = name;

  await shop.save();

  await Audits.create({
    member: user.name,
    action: 'Updated Category',
    other: category,
  });

  return {
    message: `Category "${category}" updated to "${name}" in shop "${id}".`,
  };
});
