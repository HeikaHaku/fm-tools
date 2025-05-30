<template>
  <v-dialog v-model="deleteDialog" @after-leave="reset">
    <template #activator="{ props }">
      <v-btn color="error" variant="tonal" rounded="1" v-bind="props">
        Delete Account
      </v-btn>
    </template>

    <v-card class="h-25 w-[400px] place-self-center pa-4">
      <v-card-title class="text-lg font-semibold">
        Delete Account
      </v-card-title>
      <v-divider class="mb-2" />

      <v-card-subtitle class="text-sm">
        Are you sure you want to delete your account? This action cannot be
        undone.
        <br />
        Please confirm by typing <strong>'DELETE'</strong> in the field below.
      </v-card-subtitle>

      <v-card-text>
        <v-text-field
          label="Confirm by typing 'DELETE'"
          :error-messages="
            confirm && confirm !== 'DELETE' ? ['Incorrect confirmation'] : []
          "
          class="min-w-75"
          density="compact"
          v-model="confirm"
        />
      </v-card-text>

      <v-card-actions class="flex justify-between! w-full">
        <v-btn color="error" @click="deleteDialog = false"> Cancel </v-btn>
        <v-btn
          color="secondary"
          :disabled="confirm !== 'DELETE' || processing"
          @click="deleteAccount"
        >
          Submit
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  const userStore = useUserStore();

  const { clear } = useUserSession();

  const confirm = ref('');
  const deleteDialog = ref(false);

  const processing = ref(false);

  const reset = () => {
    confirm.value = '';
    clear();
    userStore.clearCart('sell');
    processing.value = false;
  };

  const deleteAccount = async () => {
    if (confirm.value !== 'DELETE') {
      // Show an error message or handle invalid confirmation
      return;
    }
    processing.value = true;
    const { error } = await userStore.deleteUser('me');

    if (error.value) {
      // Handle error, e.g., show a notification
      console.error('Error deleting account:', error.value);
      processing.value = false;
      return;
    }

    deleteDialog.value = false;
    reset();
    navigateTo({ path: '/' });
  };
</script>
