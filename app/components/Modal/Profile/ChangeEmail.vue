<template>
  <v-dialog v-model="changeEmailDialog" @after-leave="reset">
    <template #activator="{ props }">
      <v-btn
        size="small"
        class="mt-2"
        variant="outlined"
        rounded="1"
        v-bind="props"
      >
        Change Email
      </v-btn>
    </template>

    <v-card class="h-25 w-[400px] place-self-center pa-4">
      <v-card-title class="text-lg font-semibold"> Change Email </v-card-title>
      <v-card-text class="flex flex-col items-center">
        <v-text-field
          label="New Email"
          class="w-75"
          density="compact"
          :error-messages="
            (newEmail.trim() &&
              email
                .safeParse(newEmail.trim())
                .error?.issues.map((issue) => issue.message)) ||
            []
          "
          v-model="newEmail"
        />
        <v-text-field
          label="Confirm Email"
          class="w-75"
          density="compact"
          :error-messages="!valid ? ['Emails do not match'] : []"
          v-model="confirm"
        />
      </v-card-text>

      <v-card-actions class="flex justify-between! w-full">
        <v-btn color="error" @click="changeEmailDialog = false"> Cancel </v-btn>
        <v-btn
          color="secondary"
          :disabled="!valid || processing"
          :loading="processing"
          @click="changeEmail"
          >Submit</v-btn
        >
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { email } from '~~/shared/zod-helpers';

  const userStore = useUserStore();

  const { user } = useUserSession();

  onMounted(() => {
    if (!user.value) reset();
  });

  const collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: 'base',
  });

  const newEmail = ref('');
  const confirm = ref('');

  const changeEmailDialog = ref(false);

  const processing = ref(false);

  const valid = computed(() => {
    return (
      email.safeParse(newEmail.value).success &&
      collator.compare(newEmail.value.trim(), confirm.value.trim()) === 0
    );
  });

  function reset() {
    newEmail.value = '';
    confirm.value = '';
    changeEmailDialog.value = false;
    processing.value = false;
  }

  async function changeEmail() {
    if (!email.safeParse(newEmail.value).success) {
      // Show an error message or handle invalid email
      return;
    }
    if (newEmail.value !== confirm.value) {
      // Show an error message for mismatched confirmation
      return;
    }
    processing.value = true;

    const { error } = await userStore.requestMagicLink(
      user.value!.email,
      'change-email',
      { newEmail: newEmail.value.trim() },
    );

    if (error.value) {
      // Handle error, e.g., show a notification
      console.error('Error requesting magic link:', error.value);
      return;
    }

    reset();
  }
</script>
