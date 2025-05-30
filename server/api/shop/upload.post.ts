import ShopModel from '~~/server/models/shop';
import Audits from '~~/server/models/audit';
import { shopSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const shopUploadSchema = z
    .array(shopSchema)
    .min(1, 'At least one shop must be provided');

  const result = shopUploadSchema.safeParse(await readBody<Shop[]>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid shop data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;

  // Not strictly required, but spreading to show it's meant to be an array
  // Using create instead of insertMany to run the pre-save hooks
  const shops = await ShopModel.create<Shop>(...body);

  if (!shops) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create shops',
    });
  }

  const names = shops.map((shop) => shop.name).join(', ');

  await Audits.create({
    member: user.name,
    action: `Uploaded ${shops.length} Shop${shops.length === 1 ? '' : 's'}`,
    other: names,
  });

  return { message: `Shops [${names}] created successfuly.` };
});
