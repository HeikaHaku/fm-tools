<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
  const { loggedIn, session, clear, fetch } = useUserSession();

  const userStore = useUserStore();

  onMounted(async () => {
    if (!loggedIn.value) userStore.clearCart('sell');
    else {
      await fetch();
      await userStore.fetchMe();
    }
  });

  watch(
    session,
    async (newSession) => {
      if (loggedIn.value && (!newSession || !newSession.user)) {
        await clear();
        await userStore.clearCart('sell');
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
