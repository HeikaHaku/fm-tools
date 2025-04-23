import { Audits } from '~~/server/models';

export const middleware = ['user'];

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = event.context;
  const { user: sessionUser } = session!;

  const { characters, role, currencies, _id, ...body } =
    await readBody<Partial<User>>(event);

  if (_id !== user!._id!.toString())
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'User ID does not match',
    });

  if (isSelf) await user!.set(body).save();
  else {
    const newRole: RoleType = role!;
    const sessionRole = runtimeTypes.RoleType.indexOf(sessionUser!.role);
    if (
      runtimeTypes.RoleType.indexOf(role!) > sessionRole ||
      runtimeTypes.RoleType.indexOf(user!.role) > sessionRole ||
      (newRole !== user!.role && user!.role === 'Root')
    )
      throw createError({
        statusCode: 403,
        statusMessage: 'Forbidden',
        message: 'You do not have permission to access this resource',
      });
    await user!
      .set({
        ...(newRole === user!.role ? {} : { role: newRole }),
        currencies,
        ...body,
      })
      .save();

    await Audits.create({
      member: sessionUser!.name,
      action: `Updated User ${user!._id}`,
      other: body.name ?? user!.name,
    });
  }

  return { success: true };
});
