<template>
  <div class="h-full w-full flex justify-center align-start pt-15">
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
                v-model="shop.hidden"
              />
            </span>
          </template>

          <span class="text-xs">
            Hidden shops are not shown to non-staff.
          </span>
        </v-tooltip>
        <v-text-field
          label="Shop Name"
          required
          class="w-full"
          v-model="shop.name"
        />
        <v-textarea
          label="Description"
          no-resize
          class="w-full"
          v-model="shop.description"
        />
        <v-text-field
          label="Image URL"
          placeholder="https://example.com/image.jpg"
          class="w-full"
          v-model="shop.image"
        />
        <v-select
          label="Currency"
          :items="runtimeTypes.Currency"
          class="w-full"
          v-model="shop.currency"
        />
        <v-dialog v-if="shop._id" v-model="deleteDialog">
          <template #activator="{ props: dialogProps }">
            <v-btn
              color="red-lighten-1"
              v-bind="dialogProps"
              prepend-icon="mdi-delete"
            >
              Delete Shop
            </v-btn>
          </template>

          <v-card class="h-25 w-[400px] place-self-center pa-4">
            <v-card-title class="text-lg font-semibold text-center text-wrap">
              Delete Shop &mdash; {{ shop.name }}
            </v-card-title>
            <v-divider class="mb-2" />

            <v-card-subtitle class="text-sm text-wrap text-center">
              <p>
                Note that deleting a shop will remove all associated categories
                and items, and refresh the shop list, so if you have any unsaved
                changes, they will be lost. Please save your changes before
                deleting a shop.
              </p>

              <br />

              <p>Are you sure you want to delete the {{ shop.name }} shop?</p>

              <br />

              <p>This action cannot be undone.</p>
            </v-card-subtitle>

            <v-card-actions class="flex justify-between! w-full">
              <v-btn color="error" @click="deleteDialog = false">
                Cancel
              </v-btn>
              <v-btn color="secondary" @click="deleteShop"> Submit </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </div>
    </form>

    <v-divider vertical class="mx-3" />

    <div class="flex-1 h-full">
      <v-img v-if="shop.image" :src="shop.image" cover class="h-full w-full" />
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
  const props = defineProps<{ tab?: 'shop' | 'category' | 'item' }>();

  const emit = defineEmits<{
    (e: 'shop:delete'): void;
  }>();

  const store = useShopStore();

  const deleteDialog = ref(false);

  watch(
    () => props.tab,
    () => (deleteDialog.value = false),
  );

  async function deleteShop() {
    if (!shop.value._id) {
      return;
    }
    const { error } = await store.deleteShop(shop.value._id);
    if (error.value) {
      // TODO: Handle error appropriately
      console.error('Failed to delete shop:', error.value);
      return;
    }

    deleteDialog.value = false;
    emit('shop:delete');
  }
</script>
