<template>
  <v-menu open-on-hover>
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        variant="text"
        prepend-icon="mdi-account-circle"
        class="ma-2"
        rounded="1"
      >
        Account
      </v-btn>
    </template>

    <v-list>
      <v-list-item
        to="/profile/me"
        title="Profile"
        prepend-icon="mdi-badge-account-horizontal"
      />
      <v-list-item title="Sign Out" prepend-icon="mdi-logout" @click="logout" />
    </v-list>
  </v-menu>
</template>

<script lang="ts" setup>
  defineProps<{
    logout: () => void;
    user: User;
  }>();
</script>
