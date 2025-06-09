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
        <span>Add New Shop</span>
      </v-btn>
    </template>

    <v-card class="max-w-[600px] place-self-center">
      <v-card-title class="text-h6 text-center">Add New Shop</v-card-title>

      <v-card-subtitle class="text-sm text-center text-wrap">
        Note that creating a shop will refresh the shop list, so if you have any
        unsaved changes, they will be lost. Please save your changes before
        adding a new shop.
      </v-card-subtitle>

      <v-divider class="mt-2" />

      <v-card-text>
        <AdminShopEdit class="pt-0!" v-model:shop="shop" />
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
  const configStore = useConfigStore();
  const store = useShopStore();

  const { data } = await configStore.fetchOne('defaultCurrency');

  const open = ref(false);

  function getInitialState(): Shop {
    return {
      name: '',
      description: '',
      categories: [],
      currency: (data.value?.value as Currency) ?? runtimeTypes.Currency[0],
      visibility: '',
      hidden: true, // Default to hidden, as a shop with nothing in it should not be visible
    };
  }

  function reset() {
    open.value = false;
    shop.value = getInitialState();
  }

  const shop = ref<Shop>(getInitialState());

  async function save() {
    if (!shop.value.name) {
      return;
    }

    const { error } = await store.addShop(shop.value);
    if (error.value) {
      // Handle error appropriately, e.g., show a notification
      console.error('Error adding shop:', error.value);
      return;
    }

    reset();
    await store.fetchAll();
  }
</script>
