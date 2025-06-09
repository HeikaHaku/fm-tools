<template>
  <v-dialog class="max-w-[648px]" v-model="open" @after-leave="reset">
    <template #activator="{ props: dialogProps }">
      <v-btn
        color="primary"
        class="text-xs"
        icon="mdi-pencil"
        variant="plain"
        density="compact"
        v-bind="dialogProps"
      />
    </template>

    <v-card class="h-25 w-[600px] place-self-center pa-4">
      <v-card-title class="text-lg font-semibold text-center text-wrap">
        Edit User &mdash; {{ user.name }}
      </v-card-title>
      <v-divider class="mb-2" />

      <v-card-text class="w-full">
        <v-row dense>
          <v-col cols="12" md="6">
            <v-text-field
              label="Username"
              variant="outlined"
              required
              v-model="active.name"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              label="Email"
              variant="outlined"
              required
              v-model="active.email"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-select
              :items="roles"
              label="Role"
              variant="outlined"
              required
              v-model="active.role"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              label="Avatar URL"
              variant="outlined"
              v-model="active.avatar"
            />
          </v-col>

          <v-col
            v-for="(_, currency) in active.currencies"
            :key="currency"
            cols="12"
            md="6"
          >
            <v-number-input
              :label="`${currency}`"
              variant="outlined"
              type="number"
              required
              control-variant="stacked"
              v-model="active.currencies[currency]"
            />
          </v-col>
        </v-row>
      </v-card-text>

      <v-card-actions class="flex justify-between! w-full">
        <v-btn color="error" @click="open = false"> Cancel </v-btn>
        <v-btn color="secondary" @click="updateUser"> Save Changes </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  const store = useUserStore();

  const { user: sessionUser } = useUserSession();

  const props = defineProps<{
    user: User;
  }>();

  const emit = defineEmits<{
    (e: 'close'): void;
  }>();

  const open = ref(false);

  const active = ref<User>(JSON.parse(JSON.stringify(props.user)));

  const roles = computed(() => {
    const roleIndex = runtimeTypes.RoleType.findIndex(
      // Can't get here if you're not logged in
      (role) => role === sessionUser.value!.role,
    );
    // Get all roles up to and including the user's role
    return runtimeTypes.RoleType.slice(0, roleIndex + 1);
  });

  function reset() {
    active.value = JSON.parse(JSON.stringify(props.user));
  }

  async function updateUser() {
    const { error } = await store.update(active.value._id!, active.value);
    if (error.value) {
      // Handle error, e.g., show a notification
      console.error('Failed to update user:', error.value);
      return;
    }

    open.value = false;
    emit('close');
  }
</script>
