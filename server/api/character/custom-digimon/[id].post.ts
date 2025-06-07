import { CustomDigimonModel, Users, Audits } from '~~/server/models';
import type { Types } from 'mongoose';
import { customDigimonSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id', { decode: true });

  const result = customDigimonSchema.safeParse(
    await readBody<CustomDigimon>(event),
  );

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Invalid request body.',
      data: result.error.message,
    });
  }

  const { custom, creator, type, ...body } = result.data;

  const { user } = getQuery(event) as { user?: string };

  if (!body.forms)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'You must set at least one form.',
    });

  const { user: sessionUser } = await getUserSession(event);

  if (!sessionUser)
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized',
      message: 'User not authenticated.',
    });

  const customDigimon = await CustomDigimonModel.findById(id).exec();

  if (!customDigimon)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Custom Digimon not found.',
    });

  const isOwner = (
    customDigimon.creator as unknown as Types.ObjectId | undefined
  )?.equals(sessionUser.id);
  const isStaff = sessionUser.role !== 'Member';

  if (!isOwner && !isStaff)
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: 'You do not have permission to update this custom digimon.',
    });
  else if (isStaff && user) {
    const userData = await Users.findOne({
      $or: idOrNameQuery(user, 'name'),
    })
      .select('_id')
      .lean<User>()
      .exec();

    if (!userData)
      throw createError({
        statusCode: 404,
        statusMessage: 'Not Found',
        message: 'User not found.',
      });

    (body as Partial<CustomDigimon>).creator = userData._id;
  }

  customDigimon.set(body);
  await customDigimon.save();

  if (!isOwner)
    await Audits.create({
      member: sessionUser.id,
      action: 'Updated Custom Digimon',
      other: id,
    });

  if (user) {
    await Audits.create({
      member: sessionUser.id,
      action: `Set owner of Custom Digimon ${id}`,
      other: user,
    });
  }

  return {
    message: `Custom Digimon ${id} updated successfully.`,
    customDigimon: customDigimon.toObject(),
  };
});
