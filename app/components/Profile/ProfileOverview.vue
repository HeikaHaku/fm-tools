<template>
  <div class="flex flex-col gap-4">
    <v-card elevation="2" class="pa-4" variant="tonal">
      <v-card-title class="text-xl font-semibold" tag="h2">
        User Info
      </v-card-title>
      <v-divider class="mb-2 opacity-33!" />
      <div class="space-y-2">
        <div><strong>Username:</strong> {{ user.name }}</div>
        <div><strong>Role:</strong> <RoleEmblem :role="user.role" /></div>
        <template v-if="isMe">
          <div><strong>Email:</strong> {{ user.email }}</div>
          <v-btn size="small" class="mt-2" variant="outlined" rounded="1">
            Change Email
          </v-btn>
        </template>
      </div>
    </v-card>

    <v-card elevation="2" class="pa-4" variant="tonal">
      <v-card-title class="text-xl font-semibold" tag="h2">
        Currencies
      </v-card-title>
      <v-divider class="mb-2 opacity-33!" />
      <div class="space-y-1">
        <div v-for="(value, key) in user.currencies" :key="key">
          <strong class="capitalize">{{ key }}:</strong> {{ formatter(value) }}
        </div>
      </div>
    </v-card>

    <template v-if="isMe">
      <v-card elevation="2" class="pa-4" variant="tonal">
        <v-card-title class="text-xl font-semibold" tag="h2">
          Account Settings
        </v-card-title>
        <v-divider class="mb-2 opacity-33!" />
        <div class="space-y-1">
          <v-btn color="error" variant="tonal" rounded="1">
            Delete Account
          </v-btn>
        </div>
      </v-card>
    </template>
  </div>
</template>

<script lang="ts" setup>
  defineProps<{ user: User; isMe: boolean }>();

  const formatter = new Intl.NumberFormat().format;
</script>
