import { CustomDigimonModel, Users, Audits } from '~~/server/models';
import type { Types } from 'mongoose';
import { customDigimonSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  const { id } = event.context.params as { id: string };

  const result = customDigimonSchema
    .partial()
    .safeParse(await readBody<Partial<CustomDigimon>>(event));

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Invalid request body.',
      data: result.error.message,
    });
  }

  const body: Partial<CustomDigimon> = result.data;

  const { user } = getQuery(event) as { user?: string };

  if (body.custom) delete body.custom;
  if (body._id) delete body._id;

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
      $or: [{ _id: user }, { name: user }],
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

    body.creator = userData._id;
  } else if (isOwner) {
    // If the user is the owner, this field is actually the username, not the ID
    // So delete it from the body to avoid confusion
    delete body.creator;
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
