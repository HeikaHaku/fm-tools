<template>
  <v-dialog class="w-[400px]" v-model="open" @after-leave="reset">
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

    <v-card class="h-25 w-[400px] place-self-center pa-4">
      <v-card-title class="text-lg font-semibold text-center text-wrap">
        Edit {{ type }} &mdash; {{ cls.name }}
      </v-card-title>
      <v-divider />

      <v-card-text class="flex flex-col justify-center align-center w-full">
        <div>
          <FormClass :type="type" v-model:cls="cls" />
        </div>

        <div v-if="type === 'Subclass'">
          <v-select
            :items="
              classes.map((c) => ({
                title: c.name,
                value: c._id,
              }))
            "
            label="Subclass Of"
            class="w-[300px]"
            hide-details
            mandatory
            v-model="classId"
          >
            <template #selection="{ item }">
              <span>{{ item.title }}</span>
            </template>
          </v-select>
        </div>
      </v-card-text>

      <v-card-actions class="flex justify-between! w-full">
        <v-btn color="error" @click="open = false"> Cancel </v-btn>
        <v-btn color="secondary" @click="handleSave"> Submit </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  const props = defineProps<{
    type: 'Class' | 'Subclass';
    // We don't need this for Classes, but it's useful to guarantee it for subclasses
    classes: CharacterClass[];
    active: CharacterClass | CharacterSubclass;
  }>();

  const emit = defineEmits<{
    (e: 'close'): void;
  }>();

  const store = useClassStore();

  const open = ref(false);

  const cls = ref<Partial<CharacterClass | CharacterSubclass>>({
    ...props.active,
  });

  const classId = defineModel<string>('classId');

  async function handleSave() {
    if (!cls.value._id) {
      console.error('Class ID is required');
      return;
    }
    // TODO: Display errors in the UI
    switch (props.type) {
      case 'Class': {
        const { error: updateError } = await store.update(
          cls.value._id,
          cls.value as CharacterClass,
        );
        if (updateError.value) {
          console.error('Failed to edit class:', updateError.value);
          return;
        }
        break;
      }
      case 'Subclass': {
        if (!classId.value) {
          console.error('Class ID is required for subclasses');
          return;
        }
        const { error: updateError } = await store.updateSubclass(
          classId.value,
          cls.value as CharacterSubclass,
        );

        if (updateError.value) {
          console.error('Failed to edit subclass:', updateError.value);
          return;
        }
      }
    }

    open.value = false;
    emit('close');
  }

  function reset() {
    cls.value = {
      ...props.active,
    };
    classId.value = undefined;
  }
</script>
