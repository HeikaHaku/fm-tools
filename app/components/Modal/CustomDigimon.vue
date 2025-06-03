<template>
  <v-dialog class="w-fit" v-model="open" @after-leave="close">
    <template #activator="activator">
      <slot name="activator" v-bind="activator">
        <ExpandingButton
          v-bind="activator.props"
          :icon="mode === 'edit' ? 'mdi-square-edit-outline' : 'mdi-plus'"
          :label="
            mode === 'edit' ? 'Edit Custom Digimon' : 'Create Custom Digimon'
          "
        />
      </slot>
    </template>
    <v-card class="pa-4 max-w-4xl w-4xl text-center place-self-center">
      <h1 class="text-h4 font-semibold mb-4">
        {{ mode === 'edit' ? 'Edit' : 'Create A' }} Custom Digimon
      </h1>

      <v-expand-transition mode="out-in">
        <div v-if="numForms > 0">
          <slot name="formExtra" :digimon="digimon" />
          <CustomDigiCarousel
            v-slot="{ form }"
            key="carousel"
            :digimon="digimon"
            @selected="handleSelected"
          >
            <FormCustomDigimon v-bind="form" />
          </CustomDigiCarousel>
        </div>

        <div v-else key="empty">Click Add Form to get started!</div>
      </v-expand-transition>

      <v-divider class="my-4" />
      <!-- <div class="flex flex-row flex-wrap justify-space-around gap-4 mt-4"> -->
      <v-row dense class="mt-2 mb-2">
        <v-col cols="12" md="4" class="text-center">
          <ModalBBCode
            v-if="numForms > 0"
            :character="digimon"
            @after-leave="open = false"
          >
            <template #note>
              <div class="text-caption flex flex-col">
                <v-divider class="my-2" />
                <p>
                  Your Custom Digimon has been saved! You can copy the BBCode
                  below to share it.
                </p>
                <p>
                  Closing this window will complete the process. If you need to
                  make changes later, you can edit your Digimon from your
                  gallery or profile (if signed in).
                </p>
              </div>
            </template>

            <template #default="{ props: defaultProps }">
              <v-btn
                rounded="1"
                prepend-icon="mdi-content-save"
                color="teal-lighten-1"
                v-bind="defaultProps"
                @click="save"
              >
                <v-tooltip
                  location="top"
                  activator="parent"
                  class="text-center"
                >
                  This action is final and cannot be undone.<br />Make sure
                  you've added all the forms you want before saving.
                </v-tooltip>
                Save All
              </v-btn>
            </template>
          </ModalBBCode>
        </v-col>

        <v-col cols="12" md="4" class="text-center">
          <v-menu>
            <template #activator="{ props: activatorProps }">
              <v-btn
                v-bind="activatorProps"
                rounded="1"
                prepend-icon="mdi-plus"
              >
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

      <v-row v-if="mode === 'edit'" dense>
        <v-col cols="12" class="text-center">
          <v-dialog persistent v-model="deleteDialog">
            <template #activator="{ props: dialogProps }">
              <v-btn
                v-bind="dialogProps"
                rounded="1"
                color="red-lighten-1"
                prepend-icon="mdi-delete-forever"
              >
                Delete Custom Digimon
              </v-btn>
            </template>

            <v-card class="h-25 w-[400px] place-self-center pa-4">
              <v-card-title class="text-lg font-semibold text-center">
                Delete Custom Digimon
              </v-card-title>
              <v-divider class="mb-2" />

              <v-card-subtitle class="text-sm text-wrap text-center">
                Are you sure you want to delete this custom digimon? This action
                cannot be undone.
                <br />
              </v-card-subtitle>

              <v-card-actions class="flex justify-between! w-full">
                <v-btn color="error" @click="deleteDialog = false">
                  Cancel
                </v-btn>
                <v-btn color="secondary" @click="deleteAll"> Submit </v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>
        </v-col>
      </v-row>
      <!-- </div> -->
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<{
      mode?: 'create' | 'edit';
      customDigimon?: Partial<CustomDigimon>;
    }>(),
    {
      mode: 'create',
      customDigimon: () => ({}),
    },
  );

  const { user } = useUserSession();

  const emit = defineEmits<{
    (e: 'close'): void;
  }>();

  const store = useCustomDigimonStore();

  const digimon = ref({
    type: 'Digimon',
    custom: true,
    forms: {},
    ...props.customDigimon,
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

  const open = defineModel<boolean>('open', { default: false });
  const deleteDialog = ref(false);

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

    if (!selected.value) selected.value = { level, index: 0 };
  }

  function removeForm() {
    if (selected.value) {
      const { level, index } = selected.value;
      const forms = digimon.value.forms[level];
      if (forms) forms.splice(index, 1);
    }
  }

  function close() {
    emit('close');

    reset();
  }

  function reset() {
    digimon.value = {
      type: 'Digimon',
      custom: true,
      forms: {},
      ...props.customDigimon,
    } as CustomDigimon;
  }

  async function save() {
    if (numForms.value === 0) return;

    if (props.mode === 'edit') {
      if (!digimon.value._id) return;

      const { error: saveError } = await store.update({
        id: digimon.value._id,
        customDigimon: digimon.value,
        // Only staff can change the creator, and all non Member roles are staff
        // This is also properly guarded in the backend
        user:
          (user.value &&
            user.value.role !== 'Member' &&
            digimon.value.creator) ||
          undefined,
      });

      if (saveError.value) {
        // TODO: Display error to user
        console.error('Error saving custom Digimon:', saveError.value);
        return;
      }

      const { error: fetchError } = await store.fetchOne(digimon.value._id);

      if (fetchError.value) {
        console.error(
          'Error fetching updated custom Digimon:',
          fetchError.value,
        );
        return;
      }
    } else {
      const { error: createError } = await store.create(digimon.value);

      if (createError.value) {
        // TODO: Display error to user
        console.error('Error creating custom Digimon:', createError.value);
        return;
      }
    }
    // open.value = false; // Close dialog after saving
  }

  async function deleteAll() {
    if (!digimon.value._id) return;

    const { error: deleteError } = await store.deleteCustomDigimon(
      digimon.value._id,
    );

    if (deleteError.value) {
      // TODO: Display error to user
      console.error('Error deleting custom Digimon:', deleteError.value);
      return;
    }

    deleteDialog.value = false; // Close delete dialog
    open.value = false; // Close dialog after deletion
  }
</script>
