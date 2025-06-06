<template>
  <div class="h-full flex items-center max-w-7xl mx-auto">
    <v-card class="w-full mx-auto place-self-center">
      <v-card-text class="p-4 sm:p-6 h-full">
        <!-- 🔁 Shop Selector -->
        <div class="mb-4">
          <!-- Mobile: Dropdown -->
          <div v-if="$vuetify.display.mdAndDown">
            <v-select
              label="Shop"
              density="compact"
              variant="outlined"
              class="w-full sm:w-64"
            />
          </div>

          <!-- Desktop: Slide Group -->
          <div v-else class="grid grid-cols-[1fr_auto] gap-2">
            <v-slide-group
              show-arrows
              center-active
              :multiple="multi"
              hide-details
              v-model="selectedShop"
            >
              <v-slide-group-item
                v-slot="{ isSelected, toggle }"
                v-for="(shop, index) in shops || []"
                :key="index"
                :value="shop"
              >
                <v-btn
                  class="ma-1"
                  :color="isSelected ? 'primary' : 'grey'"
                  rounded="1"
                  @click="toggle"
                >
                  {{ shop.name }}
                </v-btn>
              </v-slide-group-item>
            </v-slide-group>

            <v-switch
              label="Select multiple"
              inset
              hide-details
              density="compact"
              color="primary"
              v-model="multi"
            />
          </div>
        </div>

        <!-- 📂 Category Selector or Header -->
        <div class="mb-6">
          <!-- Mobile: Dropdown -->
          <div v-if="$vuetify.display.mdAndDown">
            <v-select
              label="Category"
              density="compact"
              variant="outlined"
              class="w-full sm:w-64"
            />
          </div>

          <!-- Desktop: Chip Group -->
          <div v-else class="flex-wrap gap-2">
            <v-chip
              v-if="categories.length > 1"
              class="ma-1"
              :color="selectedCategory === null ? 'primary' : 'grey'"
              text-color="white"
              @click="selectedCategory = null"
            >
              All
            </v-chip>
            <v-chip
              v-for="(category, index) in categories"
              :key="index"
              class="ma-1"
              :color="selectedCategory?.includes(category) ? 'primary' : 'grey'"
              text-color="white"
              @click="toggleCategory(category)"
            >
              {{ category.name }}
            </v-chip>
          </div>
        </div>

        <div
          v-if="
            !selectedShop ||
            (Array.isArray(selectedShop) && selectedShop.length === 0)
          "
          class="h-[400px] place-content-center"
        >
          <v-alert
            class="w-fit mx-auto"
            type="info"
            variant="tonal"
            elevation="2"
            border="top"
          >
            Select a shop to get started!
          </v-alert>
        </div>

        <!-- 🛍️ Item Grid -->
        <div
          v-if="items && items.length > 0"
          class="max-h-[400px] h-[400px] overflow-y-auto pr-4"
        >
          <v-row dense>
            <v-col
              v-for="(item, index) in items"
              :key="index"
              cols="12"
              sm="6"
              lg="4"
            >
              <v-card
                class="hover:brightness-110 cursor-pointer transition h-[175px]"
                elevation="2"
                :variant="selectedItem?._id === item._id ? 'tonal' : 'elevated'"
                :color="
                  selectedItem?._id === item._id ? 'primary' : 'transparent'
                "
                @click="
                  selectedItem?._id === item._id
                    ? (selectedItem = null)
                    : (selectedItem = item)
                "
              >
                <v-card-text class="flex! flex-col h-full">
                  <h3 class="text-lg font-bold">
                    {{ item.name }}
                  </h3>
                  <p class="text-sm text-gray-400 line-clamp-3">
                    {{ item.description }}
                  </p>
                  <v-spacer />
                  <div class="text-right font-semibold mt-2">
                    {{ formatter(item.price) }} {{ item._currency }}
                  </div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </div>

        <v-divider />

        <!-- 🔍 Item Detail -->
        <div class="mt-6 flex flex-col md:flex-row">
          <div class="mx-auto w-md max-w-md h-[260px] flex justify-center">
            <ShopCharacterInfo
              v-if="loggedIn"
              v-model:selected-character="selectedCharacter"
            />

            <v-dialog v-else class="max-w-[420px]">
              <template #activator="{ props }">
                <v-btn
                  v-bind="props"
                  class="text-center sm:text-start! place-self-center"
                  color="primary"
                  rounded="1"
                  variant="plain"
                >
                  <template #prepend>
                    <v-icon icon="mdi-login" />
                  </template>
                  Login to Purchase Items
                </v-btn>
              </template>

              <Login />
            </v-dialog>
          </div>
          <v-divider
            :vertical="$vuetify.display.mdAndUp"
            class="my-3 mx-0 md:mx-3 md:my-0"
          />
          <div class="mx-auto max-w-2xl w-full">
            <v-card
              v-if="selectedItem"
              class="w-full max-h-[260px] h-[260px]"
              elevation="6"
              variant="tonal"
              color="primary"
            >
              <v-card-text>
                <h2 class="text-2xl font-bold mb-2">{{ selectedItem.name }}</h2>
                <p class="text-gray-300 mb-4 max-h-[75px] overflow-y-auto pr-4">
                  {{ selectedItem.description }}
                </p>
                <div class="text-lg font-semibold mb-6">
                  <template v-if="quantity && quantity > 1">
                    {{ formatter(quantity * selectedItem.price) }}
                    {{ selectedItem._currency }}
                    <span class="text-sm text-gray-300">
                      ({{ formatter(selectedItem.price) }}
                      {{ selectedItem._currency }} &times;
                      {{ formatter(quantity) }})
                    </span>
                  </template>
                  <template v-else>
                    {{ formatter(selectedItem.price) }}
                    {{ selectedItem._currency }}
                  </template>
                </div>

                <div
                  class="flex flex-col sm:flex-row gap-4 items-start sm:items-center"
                >
                  <v-number-input
                    control-variant="stacked"
                    inset
                    label="Quantity"
                    :min="1"
                    :max="
                      selectedItem?.limit === 0
                        ? undefined
                        : selectedItem?.limit
                    "
                    density="compact"
                    variant="solo"
                    hide-details
                    class="w-full md:w-24"
                    :precision="0"
                    v-model="quantity"
                  />
                  <ShopAddToCartButton
                    :item="selectedItem"
                    :quantity="quantity"
                    :shop="selectedItem._shop!"
                    :currency="selectedItem._currency!"
                    :selected-character="selectedCharacter"
                  />
                </div>
              </v-card-text>
            </v-card>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>

<script lang="ts" setup>
  import { wordsToNumbers } from '@insomnia-dev/words-to-numbers';

  const { loggedIn } = useUserSession();

  const shopStore = useShopStore();

  type EnrichedItem = Item & {
    _currency?: Shop['currency'];
    _shop?: Shop['name'];
  };

  const { data, pending: _pending } = await shopStore.fetchAll();
  const formatter = new Intl.NumberFormat().format;
  const collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: 'base',
  });

  const shops = computed(() => {
    return (data.value?.items ?? []).sort((a, b) =>
      collator.compare(a.name, b.name),
    );
  });

  const selectedShop = ref<Shop | Shop[] | null>(null);
  const categories = computed(() => {
    const cat: { [key: string]: Category } = {};

    const shops = Array.isArray(selectedShop.value)
      ? selectedShop.value
      : selectedShop.value
        ? [selectedShop.value]
        : [];

    for (const shop of shops) {
      for (const category of shop.categories) {
        const enrichedItems = category.items.map((item) => ({
          ...item,
          _currency: shop.currency,
          _shop: shop.name,
        }));

        if (cat[category.name])
          cat[category.name]!.items.push(...enrichedItems);
        else
          cat[category.name] = {
            ...category,
            items: enrichedItems,
          };
      }
    }

    return Array.from(Object.values(cat)).sort((a, b) => {
      if (a.name === 'Uncategorized') return -1;
      if (b.name === 'Uncategorized') return 1;
      return a.name.localeCompare(b.name);
    });
  });
  const selectedCategory = ref<Category[] | null>(null);
  const multi = ref(true);

  watch(multi, (val) => {
    if (!val) {
      if (Array.isArray(selectedShop.value) && selectedShop.value.length > 1) {
        selectedShop.value = null;
      }
      if (
        Array.isArray(selectedCategory.value) &&
        selectedCategory.value.length > 1
      ) {
        selectedCategory.value = null;
      }

      if (!selectedShop.value) selectedItem.value = null;
    }
  });

  watch(
    categories,
    (val) => {
      if (selectedCategory.value) {
        selectedCategory.value = selectedCategory.value.filter((cat) =>
          val.includes(cat),
        );
        if (selectedCategory.value?.length === 0) selectedCategory.value = null;
      }
      if (selectedCategory.value === null && val.length === 1)
        selectedCategory.value = [val[0]!];
    },
    { immediate: true },
  );

  const toggleCategory = (category: Category) => {
    if (selectedCategory.value === null) selectedCategory.value = [category];
    else {
      if (multi.value) {
        if (
          selectedCategory.value.length === 1 &&
          selectedCategory.value.includes(category)
        )
          selectedCategory.value = null;
        else if (selectedCategory.value.includes(category))
          selectedCategory.value.splice(
            selectedCategory.value.indexOf(category),
            1,
          );
        else selectedCategory.value.push(category);
      } else if (selectedCategory.value.includes(category))
        selectedCategory.value = null;
      else selectedCategory.value = [category];
    }
    if (selectedCategory.value?.length === 0) selectedCategory.value = null;
  };

  const items = computed<EnrichedItem[]>(() => {
    let items: EnrichedItem[] = [];
    if (selectedCategory.value === null)
      items = categories.value.flatMap((cat) => cat.items);
    else items = selectedCategory.value.flatMap((cat) => cat.items);

    return items.sort((a, b) =>
      collator.compare(
        String(wordsToNumbers(a.name.trim())),
        String(wordsToNumbers(b.name.trim())),
      ),
    );
  });

  watch(items, (val) => {
    if (selectedItem.value && !val.includes(selectedItem.value))
      selectedItem.value = null;
  });

  const quantity = ref<number>(1);

  const selectedItem = ref<EnrichedItem | null>(null);

  watch(selectedItem, () => (quantity.value = 1));

  watchDebounced(
    quantity,
    (val) => {
      if (!selectedItem.value || !val) return;

      const limit = selectedItem.value.limit;
      if (limit && val > limit) quantity.value = limit;
      // else if (val < 1) quantity.value = 1;
    },
    { debounce: 500 },
  );

  const selectedCharacter = ref<Character | null>(null);
</script>

<style lang="scss" scoped></style>
