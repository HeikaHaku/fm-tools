<template>
  <div class="w-full h-full absolute top-0 left-0 flex">
    <div class="grid grid-rows-[auto_1fr] gap-2 w-[250px]">
      <ModalAdminShopAdd />

      <v-list class="gap-2 relative" :selected="[active?._id]">
        <v-list-item
          v-for="shop in shops"
          :key="shop._id"
          :value="shop._id"
          variant="tonal"
          class="rounded-md! my-2"
          :base-color="isHidden(shop) ? undefined : 'blue-lighten-2'"
          @click="setActive(shop)"
        >
          {{ shop.name }}
        </v-list-item>
      </v-list>
    </div>

    <v-divider vertical class="mx-3" />

    <div class="h-full w-full">
      <div v-if="active" class="flex flex-col w-full h-full gap-4">
        <v-tabs fixed-tabs class="w-full" v-model="tab">
          <v-tab
            v-for="t in tabs"
            :key="t.key"
            :value="t.key"
            :prepend-icon="t.icon"
          >
            {{ t.name }}
          </v-tab>
        </v-tabs>

        <v-tabs-window
          v-if="active"
          class="h-full w-full flex-grow"
          v-model="tab"
        >
          <v-tabs-window-item
            v-for="t in tabs"
            :key="t.key"
            :value="t.key"
            class="h-full relative"
          >
            <component
              :is="t.component"
              class="absolute top-0 left-0 w-full"
              :tab="tab"
              v-model:shop="active"
              v-model:category="activeCategory"
              v-model:item="activeItem"
              @shop:delete="(refresh(), (active = undefined))"
              @update="updateShops"
            />
          </v-tabs-window-item>
        </v-tabs-window>

        <div class="flex justify-evenly">
          <!-- Save Buttons -->
          <v-tooltip location="top" class="text-center">
            <template #activator="{ props: tooltipProps }">
              <span v-bind="tooltipProps">
                <v-btn :disabled="!isDirty" @click="save('current')">
                  Save Current
                </v-btn>
              </span>
            </template>

            <span class="text-wrap text-center">
              Save the currently selected {{ tab }}.
              <template v-if="tab !== 'item'"> (Not deeply nested.) </template>
            </span>
          </v-tooltip>

          <v-tooltip location="top" class="text-center">
            <template #activator="{ props: tooltipProps }">
              <span v-bind="tooltipProps">
                <v-btn :disabled="!isShopDirty" @click="save('shop')">
                  Save Shop
                </v-btn>
              </span>
            </template>

            <span class="text-wrap text-center">
              Save all changes made to the current shop.
              <br />
              (Deeply nested, meaning all categories and items will be saved as
              well.)
            </span>
          </v-tooltip>

          <v-tooltip location="top" class="text-center">
            <template #activator="{ props: tooltipProps }">
              <span v-bind="tooltipProps">
                <v-btn :disabled="!anyShopsDirty" @click="save('all')">
                  Save All Shops
                </v-btn>
              </span>
            </template>

            <span class="text-wrap text-center">
              Save all changes made to all shops.
              <br />
              (Deeply nested, meaning all categories and items will be saved as
              well.)
            </span>
          </v-tooltip>
        </div>
      </div>

      <template v-else>
        <v-alert variant="tonal" color="primary" type="info">
          Select a shop to view or edit its details, or create a new one.
        </v-alert>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { isEqual, omit } from 'lodash-es';
  import { itemSchema } from '~~/shared/zod-helpers';

  const store = useShopStore();

  const {
    data,
    error: _error,
    pending: _pending,
    refresh: refresh,
  } = await store.fetchAll();

  // const shops = computed(() =>
  //   (data.value?.items ?? []).toSorted((a, b) =>
  //     new Intl.Collator(undefined, {
  //       numeric: true,
  //       sensitivity: 'base',
  //     }).compare(a.name, b.name),
  //   ),
  // );

  const shops = ref<Shop[]>(
    JSON.parse(JSON.stringify(data.value?.items)) ?? [],
  );

  watch(
    () => data.value?.items,
    (newItems) => {
      shops.value = JSON.parse(JSON.stringify(newItems)) ?? [];
    },
  );

  // Preserve original shop data for comparison for edit comparison
  // So I can enable the save button only when changes are made
  // const originalShops = computed<Shop[]>(() =>
  //   JSON.parse(JSON.stringify(data.value?.items ?? [])),
  // );

  const active = ref<Shop>();
  const activeCategory = ref<Category>();
  const activeItem = ref<Item>();

  const isDirty = computed(() => {
    switch (tab.value) {
      case 'shop': {
        if (!active.value || !data.value?.items) return false;
        const original = data.value.items.find(
          (s) => s._id === active.value!._id,
        );
        if (!original) return false; // If original shop not found, can't save edits
        return !isEqual(
          omit(active.value, ['categories']),
          omit(original, ['categories']),
        );
      }
      case 'category': {
        if (!activeCategory.value || !active.value || !data.value?.items)
          return false;
        const originalShop = data.value.items.find(
          (s) => s._id === active.value!._id,
        );
        if (!originalShop) return false; // If original shop not found, can't save edits
        const original = originalShop.categories.find(
          (c) => c._id === activeCategory.value!._id,
        );
        if (!original) return false; // If original category not found, can't save edits
        return !isEqual(
          omit(activeCategory.value, ['items']),
          omit(original, ['items']),
        );
      }
      case 'item': {
        if (!activeItem.value || !active.value || !data.value?.items)
          return false;
        const originalShop = data.value.items.find(
          (s) => s._id === active.value!._id,
        );
        if (!originalShop) return false; // If original shop not found, can't save edits
        const items = originalShop.categories.flatMap((c) => c.items);
        const original = items.find((i) => i._id === activeItem.value!._id);
        if (!original) return false; // If original item not found, can't save edits
        return !isEqual(activeItem.value, original);
      }
      default:
        return false; // No tab selected or unknown tab
    }
  });

  function checkShopDirty(shop: Shop) {
    const original = data.value?.items.find((s) => s._id === shop._id);
    if (!original) return false; // If original shop not found, can't save edits
    return !isEqual(shop, original);
  }

  const isShopDirty = computed(() => {
    if (!active.value || !data.value?.items) return false;
    return checkShopDirty(active.value);
  });

  const anyShopsDirty = computed(() => shops.value.some(checkShopDirty));

  const shopsDirty = computed(() => shops.value.filter(checkShopDirty));

  async function save(mode: 'current' | 'shop' | 'all') {
    switch (mode) {
      case 'current': {
        switch (tab.value) {
          // TODO: Error handling
          case 'shop': {
            if (!isDirty.value) return;
            // If shop is dirty, there must be an active shop
            await store.update(active.value!._id!, active.value!);
            break;
          }
          case 'category': {
            console.log('Saving category:', activeCategory.value);
            if (!isDirty.value) return;
            // If category is dirty, there must be an active category
            await store.updateCategory(
              active.value!._id!,
              activeCategory.value!._id!,
              activeCategory.value!,
            );
            break;
          }
          case 'item': {
            if (!isDirty.value) return;
            // If item is dirty, there must be an active item
            // Since an item's category can be changed, we should find the category it
            // currently belongs to for the update
            const category = active.value?.categories.find((c) =>
              c.items.some((i) => i._id === activeItem.value?._id),
            );
            if (!category) return; // If no category found, can't save item

            console.log('Saving item:', activeItem.value);
            const result = itemSchema.safeParse(activeItem.value);
            if (!result.success) {
              console.error('Item validation failed:', result.error);
              return; // Handle validation error appropriately
            }

            const { error } = await store.updateItem(
              active.value!._id!,
              activeItem.value!,
              category.name,
            );

            if (error.value) {
              // Handle error appropriately, e.g., show a notification
              console.error('Error updating item:', error.value.data.message);
              return;
            }
            break;
          }
        }
        break;
      }

      case 'shop': {
        if (!isShopDirty.value) return;
        // If shop is dirty, there must be an active shop
        await store.update(active.value!._id!, active.value!, true);
        break;
      }

      case 'all': {
        if (!anyShopsDirty.value) return;
        // If any shop is dirty, we need to update all dirty shops
        const updates = shopsDirty.value.map((shop) =>
          store.update(shop._id!, shop, true),
        );
        await Promise.all(updates);
        break;
      }
    }
    await updateShops();
  }

  function setActive(shop: Shop) {
    if (active.value?._id === shop._id) {
      active.value = undefined; // Deselect if already active
    } else {
      active.value = JSON.parse(JSON.stringify(shop)); // Set the selected shop
    }
    tab.value = tabs[0].key; // Reset to the first tab
  }

  function isHidden(shop: Shop) {
    return (
      shop.hidden ||
      (active.value && shop._id === active.value._id && active.value.hidden)
    );
  }

  async function updateShops() {
    await refresh();
    if (active.value) {
      const updated = shops.value.find((s) => s._id === active.value?._id);

      if (updated) active.value = JSON.parse(JSON.stringify(updated));
    }
  }

  watch(
    active,
    () => {
      if (active.value) {
        const index = shops.value.findIndex((s) => s._id === active.value?._id);
        if (index !== -1) shops.value[index] = active.value;
      }
    },
    { deep: true },
  );

  const tabs = [
    {
      key: 'shop',
      name: 'Edit Shop',
      icon: 'mdi-store',
      component: resolveComponent('AdminShopEdit'),
    },
    {
      key: 'category',
      name: 'Edit Categories',
      icon: 'mdi-format-list-bulleted',
      component: resolveComponent('AdminShopCategory'),
    },
    {
      key: 'item',
      name: 'Edit Items',
      icon: 'mdi-package-variant',
      component: resolveComponent('AdminShopItem'),
    },
  ] as const;

  const tab = ref<(typeof tabs)[number]['key']>();
</script>
