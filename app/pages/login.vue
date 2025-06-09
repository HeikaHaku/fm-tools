<template>
  <v-container class="max-w-[420px]! absolute left-1/2 top-1/2 -translate-1/2">
    <Login />
  </v-container>
</template>

<script lang="ts" setup>
  definePageMeta({
    name: 'Login',
  });

  const { verifyMagicLink } = useUserStore();

  const { loggedIn } = useUserSession();

  const route = useRoute();

  if (route.query.token)
    verifyMagicLink(route.query.token as string).then(() => {
      navigateTo('/profile/me');
    });

  onMounted(() => {
    if (loggedIn.value) {
      navigateTo('/profile/me');
    }
  });

  watch(loggedIn, (val) => {
    if (val) {
      navigateTo('/profile/me');
    }
  });
</script>
