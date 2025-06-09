<template>
  <div
    v-if="active"
    class="h-full w-full flex justify-center align-start pt-15"
  >
    <form
      class="min-w-[400px] flex flex-col justify-center align-center flex-2"
      @submit.prevent
    >
      <div
        class="max-w-[400px] flex flex-col justify-center align-center w-full"
      >
        <v-tooltip location="top">
          <template #activator="{ props: tooltipProps }">
            <span class="text-center w-fit mb-3" v-bind="tooltipProps">
              <v-switch
                label="Hidden"
                hide-details
                inset
                v-model="active.hidden"
              />
            </span>
          </template>

          <span class="text-xs">
            Hidden categories are not shown to non-staff.
          </span>
        </v-tooltip>
        <v-text-field
          label="Category Name"
          required
          class="w-full"
          v-model="active.name"
        />
        <v-textarea
          label="Description"
          no-resize
          class="w-full"
          v-model="active.description"
        />
        <v-text-field
          label="Image URL"
          placeholder="https://example.com/image.jpg"
          class="w-full"
          v-model="active.image"
        />

        <v-dialog v-if="active._id" v-model="deleteDialog">
          <template #activator="{ props: dialogProps }">
            <v-btn
              color="red-lighten-1"
              v-bind="dialogProps"
              prepend-icon="mdi-delete"
            >
              Delete Category
            </v-btn>
          </template>

          <v-card class="h-25 w-[400px] place-self-center pa-4">
            <v-card-title class="text-lg font-semibold text-center text-wrap">
              Delete category &mdash; {{ active.name }}
            </v-card-title>
            <v-divider class="mb-2" />

            <v-card-subtitle class="text-sm text-wrap text-center">
              <p>
                Deleting a category will also refresh the shop list, so if you
                have any unsaved changes, they will be lost. Please save your
                changes before deleting a category.
              </p>

              <br />

              <p>
                Are you sure you want to delete the
                {{ active.name }} category?
              </p>

              <br />

              <p>This action cannot be undone.</p>
            </v-card-subtitle>

            <v-card-text
              class="text-sm text-wrap text-center place-self-center"
            >
              <v-tooltip location="top">
                <template #activator="{ props: tooltipProps }">
                  <span class="text-center w-fit" v-bind="tooltipProps">
                    <v-checkbox
                      label="Delete all items in this category"
                      hide-details
                      v-model="deleteItems"
                    />
                  </span>
                </template>

                <span class="text-xs text-wrap">
                  If checked, all items in this category will also be deleted,
                  otherwise they will be moved to the "Uncategorized" category.
                </span>
              </v-tooltip>
            </v-card-text>

            <v-card-actions class="flex justify-between! w-full">
              <v-btn color="error" @click="deleteDialog = false">
                Cancel
              </v-btn>
              <v-btn color="secondary" @click="deleteCategory"> Submit </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </div>
    </form>

    <v-divider vertical class="mx-3" />

    <div class="flex-1 h-full">
      <v-img
        v-if="active.image"
        :src="active.image"
        cover
        class="h-full w-full"
      />
      <div
        v-else
        class="h-full w-full flex justify-center bg-[var(--v-theme-secondary)]"
      >
        <span class="text-gray-500">No Image Provided</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  const shop = defineModel<Shop>('shop', { required: true });
  const active = defineModel<Category>('category', { required: true });

  const emit = defineEmits<{
    (e: 'update'): void;
  }>();

  // watch(
  //   active,
  //   () => {
  //     console.log('Active category changed:', active.value);
  //     console.log('Shop categories:', shop.value.categories);
  //   },
  //   { deep: true },
  // );

  const store = useShopStore();

  const deleteDialog = ref(false);
  // While the back-end references a "preserveItems" flag, the default code behavior
  // is to delete items in the category, so the flag is named to add an extra step.
  // However, the user may expect the opposite default behavior, so we use `deleteItems` to
  // indicate that the items won't be deleted unless the user explicitly chooses to do so.
  const deleteItems = ref(false);

  async function deleteCategory() {
    if (!active.value?._id) return;
    // Call the store to delete the category
    const { error } = await store.deleteCategory(
      shop.value._id!,
      active.value.name,
      !deleteItems.value,
    );

    if (error.value) {
      // TODO: Handle error appropriately
      console.error('Failed to delete category:', error.value);
      return;
    }

    deleteDialog.value = false;
    emit('update');
  }
</script>
