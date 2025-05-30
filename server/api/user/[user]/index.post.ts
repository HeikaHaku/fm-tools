import { Audits } from '~~/server/models';
import { userSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user, isSelf, session } = await resolveUser(event);
  const { user: sessionUser } = session!;

  const data = await readBody<Partial<User>>(event);

  if (!data)
    return createError({
      statusCode: 400,
      message: 'No user data provided',
    });

  const spreadUser = { ...user.toObject(), ...data };

  const result = userSchema.extend({ _id: z.string() }).safeParse(spreadUser);

  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid user data',
      data: z.treeifyError(result.error),
    });

  const { characters, role, currencies, _id, ...body } = result.data;

  if (_id !== user!._id!.toString())
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'User ID does not match',
    });

  if (isSelf) await user!.set(body).save();
  else {
    const sessionRole = runtimeTypes.RoleType.indexOf(sessionUser!.role);
    if (
      runtimeTypes.RoleType.indexOf(role) > sessionRole ||
      runtimeTypes.RoleType.indexOf(user.role) > sessionRole ||
      (role !== user.role && user.role === 'Root')
    )
      throw createError({
        statusCode: 403,
        statusMessage: 'Forbidden',
        message: 'You do not have permission to access this resource',
      });
    await user!
      .set({
        ...(role === user!.role ? {} : { role }),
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
