import { Audits, Users } from '~~/server/models';
import { runtimeTypes } from '#imports';

export const middleware = ['user'];

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = event.context;
  const { user: sessionUser } = session!;

  if (
    !isSelf && // Short-circuit if isSelf
    runtimeTypes.RoleType.indexOf(sessionUser!.role) <
      runtimeTypes.RoleType.indexOf(user!.role)
  ) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: 'You do not have permission to access this resource',
    });
  }

  const deleted = await user!.deleteOne().exec();
  if (deleted.deletedCount !== 1)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to delete user',
    });

  if (!isSelf) {
    await Audits.create({
      member: sessionUser!.name,
      action: `Deleted User ${user!._id}`,
      other: user!.name,
    });
  }

  // Case: Root user deleted themself
  if (user!.role === 'Root') {
    const roles = runtimeTypes.RoleType.filter(
      (role) => role !== 'Root',
    ).toReversed();

    for (const role of roles) {
      const candidate = await Users.findOne({ role })
        .sort({ created: 1 })
        .exec();
      if (candidate) {
        await candidate.set({ role: 'Root' }).save();
        await Audits.create({
          member: sessionUser!.name,
          action: `Promoted User ${candidate._id} to Root`,
          other: candidate.name,
        });
        break;
      }
    }
  }

  return { success: true };
});
