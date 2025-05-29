<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
  const { loggedIn, session, clear, fetch } = useUserSession();

  const userStore = useUserStore();

  if (!loggedIn.value) userStore.clearCart('sell');
  else {
    await fetch();
    await userStore.fetchMe();
  }

  fetch();

  watch(
    session,
    (newSession) => {
      if (loggedIn.value && (!newSession || !newSession.user)) {
        clear();
        userStore.clearCart('sell');
      }
    },
    {
      immediate: true,
    },
  );

  watch(loggedIn, async (newLoggedIn) => {
    if (newLoggedIn) {
      await fetch();
      await userStore.fetchMe();
    }
  });
</script>
