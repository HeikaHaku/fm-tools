<template>
  <div class="w-full h-full flex">
    <AdminShopCategoryEdit
      v-if="active"
      v-model:shop="shop"
      v-model:category="active"
      @update="((active = undefined), emit('update'))"
    />

    <div v-else class="flex-grow">
      <v-alert variant="tonal" color="primary" type="info">
        Select a category to view or edit its details, or create a new one.
      </v-alert>
    </div>

    <v-divider vertical class="mx-3" />

    <div class="grid grid-rows-[auto_1fr] gap-2 min-w-[300px] max-w-[300px]">
      <ModalAdminShopCategoryAdd v-model:shop="shop" @update="emit('update')" />

      <v-list class="gap-2 relative" :selected="[active?._id]">
        <v-list-item
          v-for="category in categories"
          :key="category._id"
          :value="category._id"
          variant="tonal"
          class="rounded-md! my-2"
          :base-color="isHidden(category) ? undefined : 'blue-lighten-2'"
          @click="setActive(category)"
        >
          {{ category.name }}
        </v-list-item>
      </v-list>
    </div>
  </div>
</template>

<script lang="ts" setup>
  const shop = defineModel<Shop>('shop', { required: true });
  const active = defineModel<Category>('category', { required: false });

  const props = defineProps<{ tab?: 'shop' | 'category' | 'item' }>();

  const emit = defineEmits<{
    (e: 'update'): void;
  }>();

  const categories = computed(() =>
    shop.value.categories.filter((c) => c.name !== 'Uncategorized'),
  );

  // watch(categories, () => (active.value = undefined), { immediate: true });
  watch(shop, () => {
    active.value = undefined;
  });

  watch(
    () => props.tab,
    () => (active.value = undefined),
  );

  const isHidden = (category: Category) => category.hidden;

  function setActive(category: Category) {
    if (active.value?._id === category._id) {
      active.value = undefined; // Deselect if already active
    } else {
      active.value =
        shop.value.categories.find((c) => c.name === category.name) || category;
    }
  }

  watch(
    categories,
    () => {
      if (
        !active.value ||
        !shop.value.categories.some((c) => c._id === active.value?._id)
      )
        active.value = undefined; // Reset active if no longer valid
      else
        active.value =
          shop.value.categories.find((c) => c._id === active.value?._id) ||
          active.value;
    },
    { deep: true },
  );
</script>
