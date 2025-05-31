export default defineNuxtRouteMiddleware((to) => {
  const { user } = useUserSession();

  if (to.meta.role && to.meta.role !== 'Member') {
    if (!user.value) return navigateTo('/login', { redirectCode: 302 });
    else if (user.value.role === 'Member')
      return navigateTo('/', { redirectCode: 302 });
  }
});
