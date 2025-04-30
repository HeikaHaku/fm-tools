<template>
  <v-dialog class="w-fit" @after-leave="reset">
    <template #activator="{ props }">
      <ExpandingButton
        v-bind="props"
        icon="mdi-plus"
        label="Create Custom Digimon"
      />
    </template>
    <v-card class="pa-4 max-w-4xl w-4xl text-center place-self-center">
      <h1 class="text-h4 font-semibold mb-4">Create A Custom Digimon</h1>

      <v-expand-transition mode="out-in">
        <CustomDigiCarousel
          v-slot="{ form }"
          v-if="numForms > 0"
          key="carousel"
          :digimon="digimon"
          @selected="handleSelected"
        >
          <FormCustomDigimon v-bind="form" />
        </CustomDigiCarousel>

        <div v-else key="empty">Click Add Form to get started!</div>
      </v-expand-transition>

      <v-divider class="my-4" />
      <!-- <div class="flex flex-row flex-wrap justify-space-around gap-4 mt-4"> -->
      <v-row dense class="mt-2 mb-2">
        <v-col cols="12" md="4" class="text-center">
          <v-btn
            v-if="numForms > 0"
            rounded="1"
            prepend-icon="mdi-content-save"
            color="teal-lighten-1"
          >
            Save All
          </v-btn>
        </v-col>

        <v-col cols="12" md="4" class="text-center">
          <v-menu>
            <template #activator="{ props }">
              <v-btn v-bind="props" rounded="1" prepend-icon="mdi-plus">
                Add New Form
              </v-btn>
            </template>

            <v-list>
              <v-list-item
                v-for="(level, index) in runtimeTypes.SelectableLevel"
                :key="index"
                :value="level"
                @click="addForm(level)"
              >
                <v-list-item-title class="font-medium">
                  {{ level }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </v-col>

        <v-col cols="12" md="4" class="text-center">
          <v-btn
            v-if="numForms > 0"
            rounded="1"
            color="red-lighten-1"
            prepend-icon="mdi-delete"
            @click="removeForm"
          >
            Delete Selected
          </v-btn>
        </v-col>
      </v-row>
      <!-- </div> -->
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  const digimon = ref({
    type: 'Digimon',
    custom: true,
    forms: {},
  } as CustomDigimon);

  const selected = ref<{
    level: SelectableLevel;
    index: number;
  }>();

  const numForms = computed(() => {
    return Object.values(digimon.value.forms).reduce(
      (acc, forms) => acc + (forms?.length ?? 0),
      0,
    );
  });

  function handleSelected(level: SelectableLevel, index: number) {
    selected.value = { level, index };
  }

  function addForm(level: SelectableLevel) {
    const form = {
      name: '',
      attacks: [] as CustomDigimonSingleForm['attacks'],
      abilities: [] as CustomDigimonSingleForm['abilities'],
    } as CustomDigimonSingleForm;
    (digimon.value.forms[level] ??= []).push(form);
  }

  function removeForm() {
    if (selected.value) {
      const { level, index } = selected.value;
      const forms = digimon.value.forms[level];
      if (forms) forms.splice(index, 1);
    }
  }

  function reset() {
    digimon.value = {
      type: 'Digimon',
      custom: true,
      forms: {},
    } as CustomDigimon;
  }
</script>
