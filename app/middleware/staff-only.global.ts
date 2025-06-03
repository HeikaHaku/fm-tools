/**
 * Determines if a route is considered protected (i.e. requires login and staff access).
 *
 * All routes marked with a `meta.role` higher than 'Member' are protected.
 * However, roles higher than 'Staff' (e.g., 'Admin', 'Root') are treated
 * *visually* differently—not for additional security, but to hide incomplete
 * or experimental features from general Staff.
 *
 * Any Staff can request the Admin role at any time, in order to assist with
 * development, testing, or feedback on new features.
 *
 * @param {RoleType} role - The role of the user (e.g., 'Member', 'Staff', 'Admin', 'Root').
 */
function requiresStaffAccess(role?: RoleType): boolean {
  return role !== undefined && role !== 'Member';
}

export default defineNuxtRouteMiddleware((to) => {
  const { user } = useUserSession();

  if (requiresStaffAccess(to.meta.role)) {
    if (!user.value) return navigateTo('/login', { redirectCode: 302 });
    else if (user.value.role === 'Member')
      return navigateTo('/', { redirectCode: 302 });
  }
});
