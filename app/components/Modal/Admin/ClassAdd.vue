<template>
  <v-dialog class="w-[400px]" v-model="open" @after-leave="reset">
    <template #activator="{ props: dialogProps }">
      <span class="flex flex-col w-full gap-4">
        <span class="flex justify-center">
          <v-btn color="primary" prepend-icon="mdi-plus" v-bind="dialogProps">
            Add {{ type }}
          </v-btn>
        </span>

        <v-divider />
      </span>
    </template>

    <v-card class="h-25 w-[400px] place-self-center pa-4">
      <v-card-title class="text-lg font-semibold text-center text-wrap">
        Add {{ type }}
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
  }>();

  const emit = defineEmits<{
    (e: 'close'): void;
  }>();

  const store = useClassStore();

  const open = ref(false);

  const cls = ref<Partial<CharacterClass | CharacterSubclass>>({
    name: '',
    description: '',
    hidden: true,
    ...(props.type === 'Class' ? { subclasses: [], type: 'Human' } : {}),
  });

  const classId = ref<string>();

  async function handleSave() {
    switch (props.type) {
      case 'Class': {
        const { error: saveError } = await store.addClass(
          cls.value as CharacterClass,
        );
        if (saveError.value) {
          console.error('Failed to create class:', saveError.value);
          return;
        }
        break;
      }
      case 'Subclass': {
        if (!classId.value) {
          console.error('Class ID is required for subclasses');
          return;
        }
        const { error: saveError } = await store.addSubclass(
          classId.value,
          cls.value as CharacterSubclass,
        );

        if (saveError.value) {
          console.error('Failed to create subclass:', saveError.value);
          return;
        }
      }
    }

    open.value = false;
    emit('close');
  }

  function reset() {
    cls.value = {
      name: '',
      description: '',
      hidden: true,
      ...(props.type === 'Class' ? { subclasses: [], type: 'Human' } : {}),
    };
    classId.value = undefined;
  }
</script>
