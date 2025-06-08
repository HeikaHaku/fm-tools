<template>
  <div class="h-full w-full flex justify-center align-start pt-15">
    <form
      class="flex flex-col justify-center align-center flex-2"
      @submit.prevent
    >
      <div class="flex flex-col justify-center align-center w-full gap-4">
        <div class="flex justify-around w-full">
          <v-tooltip location="top">
            <template #activator="{ props: tooltipProps }">
              <span class="text-center w-fit" v-bind="tooltipProps">
                <v-switch
                  label="Hidden"
                  hide-details
                  inset
                  v-model="active.hidden"
                />
              </span>
            </template>

            <span class="text-xs">
              Hidden items are not shown to non-staff.
            </span>
          </v-tooltip>

          <v-switch
            label="Veteran"
            hide-details
            inset
            v-model="active.veteran"
          />
        </div>

        <div class="flex justify-evenly w-full gap-4">
          <v-text-field
            label="Item Name"
            required
            class="w-full"
            v-model="active.name"
          />

          <v-text-field
            label="Image URL"
            placeholder="https://example.com/image.jpg"
            class="w-full"
            v-model="active.image"
          />
        </div>

        <v-textarea
          label="Description"
          no-resize
          class="w-full"
          v-model="active.description"
        />

        <div class="flex justify-evenly w-full gap-4">
          <v-number-input
            label="Price"
            class="w-full"
            control-variant="stacked"
            :min="0"
            v-model="active.price"
          />
          <v-number-input
            label="limit"
            class="w-full"
            :min="0"
            control-variant="stacked"
            hint="Enter 0 for no limit"
            persistent-hint
            v-model="active.limit"
          />
        </div>

        <v-select
          label="Category"
          :items="
            adjustedCategories.map((c) => ({
              title: c.name,
              value: c.name,
            }))
          "
          class="w-full"
          v-model="activeCategory"
        />
      </div>

      <div v-if="active._id" class="flex justify-center">
        <v-dialog v-if="active._id" v-model="deleteDialog">
          <template #activator="{ props: dialogProps }">
            <v-btn
              color="red-lighten-1"
              v-bind="dialogProps"
              prepend-icon="mdi-delete"
            >
              Delete Item
            </v-btn>
          </template>

          <v-card class="h-25 w-[400px] place-self-center pa-4">
            <v-card-title class="text-lg font-semibold text-center text-wrap">
              Delete Item &mdash; {{ active.name }}
            </v-card-title>
            <v-divider class="mb-2" />

            <v-card-subtitle class="text-sm text-wrap text-center">
              <p>
                Deleting an item will also refresh the shop list, so if you have
                any unsaved changes, they will be lost. Please save your changes
                before deleting an item.
              </p>

              <br />

              <p>
                Are you sure you want to delete the item
                {{ active.name }}?
              </p>

              <br />

              <p>This action cannot be undone.</p>
            </v-card-subtitle>

            <v-card-actions class="flex justify-between! w-full">
              <v-btn color="error" @click="deleteDialog = false">
                Cancel
              </v-btn>
              <v-btn color="secondary" @click="deleteItem"> Submit </v-btn>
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
  import wordsToNumbers from '@insomnia-dev/words-to-numbers';

  const shop = defineModel<Shop>('shop', { required: true });
  const active = defineModel<Item>('item', { required: true });
  const category = defineModel<Category>('category', { required: false });

  const emit = defineEmits<{
    (e: 'update'): void;
  }>();

  const store = useShopStore();

  const collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: 'base',
  });

  const deleteDialog = ref(false);

  const categories = computed(() =>
    shop.value.categories.toSorted((a, b) => {
      if (a.name === 'Uncategorized') return -1;
      if (b.name === 'Uncategorized') return 1;

      return collator.compare(
        String(wordsToNumbers(a.name.trim())),
        String(wordsToNumbers(b.name.trim())),
      );
    }),
  );

  const adjustedCategories = computed(() => {
    const uncategorized = categories.value.find(
      (c) => c.name === 'Uncategorized',
    );
    if (!uncategorized)
      return [
        {
          name: 'Uncategorized',
          items: [],
        },
        ...categories.value,
      ];
    return categories.value;
  });

  const categoryMap = computed(
    () =>
      new Map<string, string>(
        categories.value.flatMap((c) =>
          c.items.map((item) => [item._id!, c.name!]),
        ),
      ),
  );

  const originalCategoryMap = new Map<string, string>();

  onMounted(() => {
    // Store the original category map for deletion purposes
    shop.value.categories.forEach((c) => {
      c.items.forEach((item) => {
        originalCategoryMap.set(item._id!, c.name!);
      });
    });
  });

  const activeCategory = computed({
    get() {
      if (!active.value) return undefined;
      if (!active.value._id) return category.value?.name || 'Uncategorized';
      return categoryMap.value.get(active.value._id!);
    },
    set(value) {
      if (active.value && active.value._id && value) {
        const originalCategoryName = categoryMap.value.get(active.value._id)!;
        categoryMap.value.set(active.value._id, value);
        // Update the active item's category
        const newCategory = shop.value.categories.find(
          (c) => c.name === value,
        )!;
        if (!newCategory && value === 'Uncategorized') {
          // If the new category is 'Uncategorized', ensure it exists
          const cat = {
            name: 'Uncategorized',
            items: [active.value],
          };
          // categories.value.push(cat);
          shop.value.categories.push(cat);
          category.value = cat;
        } else newCategory.items.push(active.value);
        const originalCategory = shop.value.categories.find(
          (c) => c.name === originalCategoryName,
        )!;
        const itemIndex = originalCategory.items.findIndex(
          (item) => item._id === active.value._id,
        );
        if (itemIndex !== -1) {
          // Remove from original category
          originalCategory.items.splice(itemIndex, 1);
        }

        category.value = newCategory;
      } else if (active.value && value) {
        // If no _id, we are creating a new item, skip existing category logic
        // const newCategory = categories.value.find((c) => c.name === value);
        // if (newCategory) {
        //   // newCategory.items.push(active.value);
        //   category.value = newCategory;
        // } else {
        // const cat = { name: 'Uncategorized', items: [active.value] };
        // // shop.value.categories.push(cat);
        // category.value = cat;
        // }
        const cat = adjustedCategories.value.find((c) => c.name === value);
        if (cat) {
          category.value = cat;
        } else {
          category.value = { name: 'Uncategorized', items: [active.value] };
        }
      }
    },
  });

  async function deleteItem() {
    if (!active.value?._id) return;

    const categoryName = originalCategoryMap.get(active.value._id);
    if (!categoryName) {
      console.error('Item does not belong to any category');
      return;
    }

    const cat = shop.value.categories.find((c) => c.name === categoryName);

    const { error } = await store.deleteItem(
      shop.value.name,
      active.value.name,
      cat?.name,
    );

    if (error.value) {
      // TODO: Handle error appropriately
      console.error('Failed to delete item:', error.value?.data?.message);
      return;
    }

    deleteDialog.value = false;
    emit('update');
  }
</script>
