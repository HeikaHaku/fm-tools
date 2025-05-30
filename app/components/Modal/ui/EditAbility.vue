<template>
  <v-dialog class="w-fit">
    <template #activator="{ props: dialogProps }">
      <v-chip
        closable
        v-bind="dialogProps"
        class="cursor-pointer! [&_*]:cursor-pointer!"
        @click:close.stop="emit('clear')"
      >
        <v-tooltip activator="parent" location="bottom">
          {{ entry.description }}
        </v-tooltip>
        {{ entry.name }}
      </v-chip>
    </template>

    <v-card class="pa-4 w-[300px] place-self-center">
      <v-card-title class="text-center">Edit {{ labels.single }}</v-card-title>
      <v-divider class="mb-4" />
      <v-row dense>
        <v-col cols="12">
          <v-text-field label="Name" variant="outlined" v-model="entry.name" />
        </v-col>

        <v-col cols="12">
          <v-textarea
            label="Description"
            variant="outlined"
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
          Changes are saved automatically. You may close this dialog at any
          time.
        </span>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  const entry = defineModel<
    | CustomDigimonSingleForm['abilities'][number]
    | CustomDigimonSingleForm['attacks'][number]
  >('entry', {
    required: true,
  });

  const props = defineProps<{
    type: 'ability' | 'attack';
  }>();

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

  const emit = defineEmits<{
    (e: 'clear'): void;
  }>();
</script>
