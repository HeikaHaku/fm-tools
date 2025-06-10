export default defineNuxtRouteMiddleware(() => {
  const { loggedIn, user } = useUserSession();

  if (!loggedIn.value) {
    return navigateTo('/login', { redirectCode: 302 });
  }

  if (user.value?.name) {
    return navigateTo(`/profile/${user.value.name}`, { redirectCode: 302 });
  }

  // No user loaded yet - fallback
  return navigateTo('/login', { redirectCode: 302 });
});
