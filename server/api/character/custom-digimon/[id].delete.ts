import type { Types } from 'mongoose';
import { CustomDigimonModel, Audits } from '~~/server/models';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id', { decode: true });

  const { user } = await getUserSession(event);

  if (!user)
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized',
      message: 'User not authenticated',
    });

  const customDigimon = await CustomDigimonModel.findById(id).exec();

  if (!customDigimon)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Custom Digimon not found',
    });

  const isOwner = (
    customDigimon.creator as unknown as Types.ObjectId | undefined
  )?.equals(user.id);
  const isStaff = user.role !== 'Member';

  if (!isOwner && !isStaff) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: 'You do not have permission to delete this custom digimon',
    });
  }

  const deleted = await customDigimon.deleteOne();

  if (deleted.deletedCount === 0)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: `Failed to delete custom digimon ${id}`,
    });

  if (!isOwner)
    await Audits.create({
      member: user.id,
      action: 'Deleted Custom Digimon',
      other: id,
    });

  return {
    message: `Custom Digimon ${id} deleted successfully`,
    customDigimon: customDigimon.toObject(),
  };
});
