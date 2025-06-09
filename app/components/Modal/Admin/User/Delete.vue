<template>
  <v-dialog v-model="open">
    <template #activator="{ props: dialogProps }">
      <v-btn
        color="error"
        class="text-xs"
        icon="mdi-delete"
        variant="plain"
        density="compact"
        v-bind="dialogProps"
      />
    </template>

    <v-card class="h-25 w-[400px] place-self-center pa-4">
      <v-card-title class="text-lg font-semibold text-center text-wrap">
        Delete User &mdash; {{ user.name }}
      </v-card-title>
      <v-divider class="mb-2" />

      <v-card-subtitle class="text-sm text-wrap text-center">
        <p>
          Are you sure you want to delete {{ user.name }}? This will also remove
          all characters associated with this user, including their partners.
        </p>

        <br />

        <p>This action cannot be undone.</p>
      </v-card-subtitle>

      <v-card-actions class="flex justify-between! w-full">
        <v-btn color="error" @click="open = false"> Cancel </v-btn>
        <v-btn color="secondary" @click="deleteUser"> Submit </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import type { FetchError } from 'ofetch';

  const props = defineProps<{
    user: User;
  }>();

  const emit = defineEmits<{
    (e: 'close'): void;
  }>();

  const store = useUserStore();

  const open = ref(false);

  const error = ref<FetchError>();

  async function deleteUser() {
    const { error: deleteError } = await store.deleteUser(props.user._id!);
    if (deleteError.value) {
      error.value =
        deleteError.value?.data.message ||
        deleteError.value?.message ||
        'Unknown error occurred';
      return;
    }

    open.value = false;
    emit('close');
  }
</script>
