<template>
  <v-dialog v-model="changeAvatarDialog" @after-leave="avatar = ''">
    <template #activator="{ props: dialogProps }">
      <v-btn
        variant="outlined"
        v-bind="dialogProps"
        size="small"
        @click="changeAvatar"
      >
        Change Avatar
      </v-btn>
    </template>

    <v-card class="h-25 w-[400px] place-self-center pa-4">
      <v-card-title class="text-lg font-semibold"> Change Avatar </v-card-title>
      <v-card-text>
        <v-text-field
          label="New Avatar (URL)"
          class="min-w-75"
          density="compact"
          :error-messages="
            (avatar &&
              avatarSchema
                .safeParse(avatar)
                .error?.issues.map((issue) => issue.message)) ||
            []
          "
          v-model="avatar"
        />
      </v-card-text>

      <v-card-actions class="flex justify-between! w-full">
        <v-btn color="error" @click="changeAvatarDialog = false">
          Cancel
        </v-btn>
        <v-btn color="secondary" @click="changeAvatar">Submit</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { avatar as avatarSchema } from '~~/shared/zod-helpers';

  const userStore = useUserStore();

  const avatar = ref('');

  const changeAvatar = async () => {
    if (!avatarSchema.safeParse(avatar.value).success) {
      // Show an error message or handle invalid URL
      return;
    }
    await userStore.update('me', { avatar: avatar.value });
    changeAvatarDialog.value = false;
    avatar.value = '';
  };

  const changeAvatarDialog = ref(false);
</script>
