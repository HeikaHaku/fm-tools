<template>
  <v-dialog class="max-w-[648px]" v-model="open" @after-leave="reset">
    <template #activator="{ props: dialogProps }">
      <v-btn
        class="rounded-md!"
        prepend-icon="mdi-plus"
        v-bind="dialogProps"
        color="blue-lighten-3"
        variant="plain"
      >
        <span>Add New Category</span>
      </v-btn>
    </template>

    <v-card class="max-w-[600px] place-self-center">
      <v-card-title class="text-h6 text-center">
        Add New Category &mdash; {{ shop.name }}
      </v-card-title>

      <v-card-subtitle class="text-sm text-center text-wrap">
        Note that creating a category will refresh the shop list, so if you have
        any unsaved changes, they will be lost. Please save your changes before
        adding a new category.
      </v-card-subtitle>

      <v-divider class="mt-2" />

      <v-card-text>
        <AdminShopCategoryEdit
          class="pt-0!"
          v-model:shop="shop"
          v-model:category="category"
        />
      </v-card-text>
      <v-card-actions>
        <v-btn color="red-lighten-1" @click="reset">Cancel</v-btn>
        <v-spacer />
        <v-btn @click="save">Save</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  const shop = defineModel<Shop>('shop', { required: true });

  const emit = defineEmits<{
    (e: 'update'): void;
  }>();

  const store = useShopStore();

  const open = ref(false);

  function getInitialState(): Category {
    return {
      name: '',
      description: '',
      items: [],
      hidden: true, // Default to hidden, as a category with nothing in it should not be visible
    };
  }

  function reset() {
    open.value = false;
    category.value = getInitialState();
  }

  const category = ref<Category>(getInitialState());

  async function save() {
    if (!category.value.name) {
      return;
    }

    const { error } = await store.addCategory(shop.value._id!, category.value);
    if (error.value) {
      // Handle error appropriately, e.g., show a notification
      console.error('Error adding shop:', error.value.data.message);
      return;
    }

    reset();
    emit('update');
  }
</script>
