<template>
  <v-dialog v-model="open">
    <template #activator="{ props: dialogProps }">
      <v-btn
        color="red-lighten-1"
        class="text-xs"
        v-bind="dialogProps"
        prepend-icon="mdi-delete"
      >
        {{
          isMainCharacter(activeCharacter)
            ? 'Delete Character'
            : 'Delete Partner'
        }}
      </v-btn>
    </template>

    <v-card class="h-25 w-[400px] place-self-center pa-4">
      <v-card-title class="text-lg font-semibold text-center text-wrap">
        Delete
        {{ isMainCharacter(activeCharacter) ? 'Character' : 'Partner' }}
        &mdash; {{ activeCharacter.name }}
      </v-card-title>
      <v-divider class="mb-2" />

      <v-card-subtitle class="text-sm text-wrap text-center">
        <p>
          Are you sure you want to delete
          {{ activeCharacter.name }}?
          <template v-if="isMainCharacter(activeCharacter)">
            This will delete all of their partners as well.
          </template>
        </p>

        <br />

        <p>This action cannot be undone.</p>
      </v-card-subtitle>

      <v-card-actions class="flex justify-between! w-full">
        <v-btn color="error" @click="open = false"> Cancel </v-btn>
        <v-btn color="secondary" @click="deleteCharacter"> Submit </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { isMainCharacter } from '~~/shared/type-guards';

  const props = defineProps<{
    activeCharacter: Character | Partner;
    user: User;
  }>();

  const store = useUserStore();

  const open = ref(false);

  const emit = defineEmits<{
    (e: 'close'): void;
  }>();

  async function deleteCharacter() {
    const character = props.activeCharacter;
    const user = props.user;
    if (!character || !user) return;

    if (isMainCharacter(character)) {
      const { error } = await store.deleteCharacter(user._id!, character._id!);

      if (error.value) {
        console.error('Failed to delete character:', error.value);
        return;
      }
    } else {
      const charId = user.characters.find((c) =>
        c.partners.some((partner) => partner._id === character._id),
      )?._id;
      if (!charId) return;

      const { error } = await store.deletePartner(
        user._id!,
        charId,
        character._id!,
      );

      if (error.value) {
        console.error('Failed to delete partner:', error.value);
        return;
      }
    }

    // Maybe rename this to refresh
    emit('close');
    // open.value = false;
  }
</script>
