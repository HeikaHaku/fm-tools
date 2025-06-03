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
        Delete {{ type }} &mdash; {{ cls.name }}
      </v-card-title>
      <v-divider class="mb-2" />

      <v-card-subtitle class="text-sm text-wrap text-center">
        <p>
          Are you sure you want to delete the {{ cls.name }}
          {{ type.toLowerCase() }}?

          <span
            v-if="
              type === 'Class' && (cls as CharacterClass).subclasses?.length
            "
          >
            This will also remove
            <span v-if="(cls as CharacterClass).subclasses?.length === 1">
              the subclass
            </span>
            <span v-else>
              all
              {{ (cls as CharacterClass).subclasses?.length ?? 0 }} subclasses
            </span>
            associated with this class. ({{
              (cls as CharacterClass).subclasses?.map((s) => s.name).join(', ')
            }})
          </span>
        </p>

        <br />

        <p>This action cannot be undone.</p>
      </v-card-subtitle>

      <v-card-actions class="flex justify-between! w-full">
        <v-btn color="error" @click="open = false"> Cancel </v-btn>
        <v-btn color="secondary" @click="deleteClass"> Submit </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import type { FetchError } from 'ofetch';

  const props = defineProps<{
    type: 'Class' | 'Subclass';
    cls: CharacterClass | CharacterSubclass;
    classId?: string;
  }>();

  const emit = defineEmits<{
    (e: 'close'): void;
  }>();

  const store = useClassStore();

  const open = ref(false);

  const error = ref<FetchError>();

  async function deleteClass() {
    if (props.type === 'Class') {
      const { error: deleteError } = await store.deleteClass(props.cls._id!);
      if (deleteError.value) {
        error.value =
          deleteError.value?.data.message ||
          deleteError.value?.message ||
          'Unknown error occurred';
        return;
      }
    } else {
      const { error: deleteError } = await store.deleteSubclass(
        props.cls._id!,
        props.classId!,
      );
      if (deleteError.value) {
        error.value =
          deleteError.value?.data.message ||
          deleteError.value?.message ||
          'Unknown error occurred';
        return;
      }
    }

    open.value = false;
    emit('close');
  }
</script>
