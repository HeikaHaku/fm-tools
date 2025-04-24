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

  const route = useRoute();

  if (route.query.token)
    verifyMagicLink(route.query.token as string).then(() => {
      navigateTo('/me');
    });
</script>
