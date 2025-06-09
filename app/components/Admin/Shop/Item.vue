<template>
  <div class="w-full h-full flex">
    <AdminShopItemEdit
      v-if="active"
      v-model:shop="shop"
      v-model:item="active"
      @update="((active = undefined), emit('update'))"
    />

    <div v-else class="flex-grow">
      <v-alert variant="tonal" color="primary" type="info">
        Select a category to view or edit its details, or create a new one.
      </v-alert>
    </div>

    <v-divider vertical class="mx-3" />

    <div class="grid grid-rows-[auto_1fr] gap-2 min-w-[300px] max-w-[300px]">
      <ModalAdminShopItemAdd v-model:shop="shop" @update="emit('update')" />

      <v-list class="gap-2 relative" :selected="[active?._id]">
        <v-list-item
          v-for="item in items"
          :key="item._id"
          :value="item._id"
          variant="tonal"
          class="rounded-md! my-2"
          :base-color="isHidden(item) ? undefined : 'blue-lighten-2'"
          @click="setActive(item)"
        >
          {{ item.name }}
        </v-list-item>
      </v-list>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import wordsToNumbers from '@insomnia-dev/words-to-numbers';

  const shop = defineModel<Shop>('shop', { required: true });
  const active = defineModel<Item>('item', { required: false });

  const props = defineProps<{
    tab?: 'shop' | 'category' | 'item';
  }>();

  const emit = defineEmits<{
    (e: 'update'): void;
  }>();

  const collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: 'base',
  });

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

  const items = computed(() =>
    categories.value
      .flatMap((c) => c.items)
      .sort((a, b) =>
        collator.compare(
          String(wordsToNumbers(a.name.trim())),
          String(wordsToNumbers(b.name.trim())),
        ),
      ),
  );

  const isHidden = (item: Item) => item.hidden;

  function setActive(item: Item) {
    if (active.value?._id === item._id) {
      active.value = undefined; // Deselect if already active
    } else {
      active.value = item;
    }
  }

  watch(
    () => props.tab,
    () => (active.value = undefined),
  );

  watch(
    items,
    () => {
      if (
        !active.value ||
        !items.value.some((i) => i._id === active.value?._id)
      )
        active.value = undefined; // Reset active if no longer valid
      else
        active.value =
          items.value.find((i) => i._id === active.value?._id) || active.value;
    },
    { deep: true },
  );
</script>
