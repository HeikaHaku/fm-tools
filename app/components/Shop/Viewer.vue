<template>
  <div class="flex flex-col h-full relative">
    <v-btn
      rounded="1"
      variant="plain"
      to="/shop"
      prepend-icon="mdi-arrow-left"
      class="justify-start w-fit absolute! top-0 left-0"
    >
      Back to Shops
    </v-btn>

    <v-card class="mx-auto h-full flex-grow w-8/10 flex!">
      <div class="h-full flex flex-col ma-2 pb-4">
        <div class="flex-grow-2">
          <v-list-item
            v-if="shop.categories.length > 1"
            class="justify-center text-center rounded-md! mt-2"
            :color="!category ? 'primary' : 'grey'"
            variant="text"
            :to="{ path: '/shop', query: { name: shop.name }, replace: true }"
            :disabled="!category"
          >
            All
          </v-list-item>
          <v-virtual-scroll :items="shop.categories" class="h-full">
            <template #default="{ item: scrollItem }">
              <v-list-item
                :key="scrollItem._id"
                class="justify-center text-center rounded-md! my-2"
                :to="{
                  path: '/shop',
                  query: { name: shop.name, category: scrollItem.name },
                  replace: true,
                }"
                :color="
                  scrollItem.name === category?.name ||
                  shop.categories.length === 1
                    ? 'primary'
                    : 'grey'
                "
                :disabled="scrollItem.name === category?.name"
              >
                {{ scrollItem.name }}
              </v-list-item>
            </template>
          </v-virtual-scroll>
        </div>

        <div class="h-[300px] w-[330px]">
          <ShopCharacterInfo v-model:selected-character="selectedCharacter" />
        </div>
      </div>
      <v-divider vertical class="ml-2" />
      <div class="flex flex-col my-2 overflow-hidden h-full w-full relative">
        <!-- 🛍️ Item Grid -->
        <div
          v-if="items && items.length > 0"
          class="pr-4 ml-2 overflow-y-scroll scroll-smooth flex-grow max-h-[58.86vh]"
        >
          <v-row dense>
            <v-col
              v-for="(listItem, index) in items"
              :key="index"
              cols="12"
              sm="6"
              lg="4"
            >
              <v-card
                class="hover:brightness-110 cursor-pointer transition h-[175px]"
                elevation="2"
                :variant="'tonal'"
                :color="listItem._id === item?._id ? 'primary' : ''"
                :to="{
                  path: '/shop',
                  query: {
                    name: shop.name,
                    category: category?.name,
                    item:
                      listItem.name === item?.name ? undefined : listItem.name,
                  },
                  replace: true,
                }"
              >
                <v-card-text class="h-full flex! flex-col">
                  <h3 class="text-lg font-bold">
                    {{ listItem.name }}
                  </h3>
                  <p class="text-sm text-gray-400 line-clamp-3">
                    {{ listItem.description }}
                  </p>
                  <v-spacer />
                  <div class="text-right font-semibold mt-2">
                    {{ formatter(listItem.price) }} {{ shop.currency }}
                  </div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </div>

        <v-divider class="my-2" />

        <div class="ml-2 mr-4 h-[300px] max-h-[300px]">
          <v-card
            v-if="item"
            class="w-full h-full"
            elevation="6"
            variant="tonal"
            color="primary"
          >
            <v-card-text class="flex! flex-col h-full">
              <h2 class="text-2xl font-bold mb-2">{{ item.name }}</h2>
              <p
                class="text-gray-300 mb-4 flex-grow overflow-y-auto pr-4 text-lg"
              >
                {{ item.description }}
              </p>
              <div class="text-lg font-semibold mb-6">
                <template v-if="quantity && quantity > 1">
                  {{ formatter(quantity * item.price) }}
                  {{ shop.currency }}
                  <span class="text-sm text-gray-300">
                    ({{ formatter(item.price) }} {{ shop.currency }} &times;
                    {{ formatter(quantity) }})
                  </span>
                </template>
                <template v-else>
                  {{ formatter(item.price) }}
                  {{ shop.currency }}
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
                  :max="item?.limit === 0 ? undefined : item?.limit"
                  density="compact"
                  variant="solo"
                  hide-details
                  class="w-full md:w-24"
                  :precision="0"
                  v-model="quantity"
                />
                <ShopAddToCartButton
                  :item="item"
                  :quantity="quantity"
                  :shop="shop.name"
                  :currency="shop.currency"
                  :selected-character="selectedCharacter"
                />
              </div>
            </v-card-text>
          </v-card>

          <div v-else class="flex flex-col h-full justify-center">
            <div class="place-self-center">
              <v-alert
                class="w-fit mx-auto h-fit"
                type="info"
                variant="tonal"
                elevation="2"
                border="top"
              >
                Select an item to get see more information (and buy it)
              </v-alert>
            </div>
          </div>
        </div>
      </div>
    </v-card>
  </div>
</template>

<script lang="ts" setup>
  import { wordsToNumbers } from '@insomnia-dev/words-to-numbers';
  const props = defineProps<{ shop: Shop; category?: Category; item?: Item }>();

  const formatter = new Intl.NumberFormat().format;
  const collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: 'base',
  });

  const items = computed(() => {
    if (props.category) {
      return props.category.items.toSorted((a, b) =>
        collator.compare(
          String(wordsToNumbers(a.name.trim())),
          String(wordsToNumbers(b.name.trim())),
        ),
      );
    } else {
      return props.shop.categories
        .flatMap((cat) => cat.items)
        .sort((a, b) =>
          collator.compare(
            String(wordsToNumbers(a.name.trim())),
            String(wordsToNumbers(b.name.trim())),
          ),
        );
    }
  });

  const selectedCharacter = ref<Character | null>(null);

  const quantity = ref<number | null>(null);

  watch(items, () => (quantity.value = 1), { immediate: true });

  watchDebounced(
    quantity,
    (val) => {
      if (!props.item || !val) return;

      const limit = props.item.limit;
      if (limit && val > limit) quantity.value = limit;
      // else if (val < 1) quantity.value = 1;
    },
    { debounce: 500 },
  );
</script>

<style lang="scss" scoped></style>
