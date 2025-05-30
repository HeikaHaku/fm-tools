<template>
  <v-dialog class="w-fit" @after-leave="save">
    <template #activator="{ props: dialogProps }">
      <v-btn v-bind="dialogProps" rounded="1" prepend-icon="mdi-plus">
        Add New {{ labels.single }}
      </v-btn>
    </template>

    <v-card class="pa-4 w-[300px] place-self-center">
      <v-card-title class="text-center">Add {{ labels.single }}</v-card-title>
      <v-divider class="mb-4" />
      <v-row dense>
        <v-col cols="12">
          <v-text-field label="Name" outlined v-model="entry.name" />
        </v-col>

        <v-col cols="12">
          <v-textarea
            label="Description"
            outlined
            no-resize
            rows="6"
            v-model="entry.description"
          />
        </v-col>
      </v-row>

      <v-divider />

      <v-card-actions>
        <span class="text-caption text-center">
          <v-icon>mdi-information-outline</v-icon>
          {{ labels.plural }} are saved automatically once named. You may close
          this dialog at any time.
        </span>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
  const abilities = defineModel<
    CustomDigimonSingleForm['abilities' | 'attacks']
  >('abilities', {
    required: true,
  });

  const props = defineProps<{ type: 'attack' | 'ability' }>();

  const labels = computed(() => {
    switch (props.type) {
      case 'attack':
        return {
          single: 'Attack',
          plural: 'Attacks',
        };
      default:
        return {
          single: 'Ability',
          plural: 'Abilities',
        };
    }
  });

  const entry = ref<CustomDigimonSingleForm['abilities' | 'attacks'][number]>({
    name: '',
    description: '',
  });

  function reset() {
    entry.value = {
      name: '',
      description: '',
    };
  }

  function save() {
    if (entry.value.name) abilities.value.push(entry.value);
    reset();
  }
</script>
