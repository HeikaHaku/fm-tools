import type { H3Event } from 'h3';

export async function requireRole(role: RoleType, event: H3Event) {
  const session = await requireUserSession(event);
  const user = session.user;

  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized',
      message: 'User not authenticated',
    });
  }

  const requiredIndex = runtimeTypes.RoleType.indexOf(role);

  if (requiredIndex === 0) return session; // Everyone can access this endpoint

  const roleIndex = runtimeTypes.RoleType.indexOf(user.role);

  if (roleIndex === -1 || requiredIndex === -1)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Invalid role type',
    });

  if (roleIndex < requiredIndex)
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: `You must be least ${role} to access this endpoint.`,
    });

  return session;
}
