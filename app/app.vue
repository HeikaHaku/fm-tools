<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
  const { loggedIn } = useUserSession();

  const userStore = useUserStore();

  if (!loggedIn.value) userStore.clearCart('sell');
</script>
