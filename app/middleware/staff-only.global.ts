export default defineNuxtRouteMiddleware((to) => {
  const { user } = useUserSession();

  // If the route requires a user to be logged in and they are not, redirect to login
  // If the user is not Staff or higher, redirect to home
  // Note: All staff or higher roles are allowed to access protected routes
  // but they'll be hidden from nav if the role is higher than theirs
  // though they can still access the route if they know the URL
  // This is intentional, as role guards higher than Staff are just for visiblity
  // while in development, not for security
  if (to.meta.role && to.meta.role !== 'Member') {
    if (!user.value) return navigateTo('/login', { redirectCode: 302 });
    else if (user.value.role === 'Member')
      return navigateTo('/', { redirectCode: 302 });
  }
});
