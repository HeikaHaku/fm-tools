<template>
  <div class="flex gap-2 h-full flex-grow">
    <div class="flex-3">
      <!-- Inventory Viewer -->
      <v-data-table
        :headers="headers"
        :items="formatItems(character.inventory)"
        class="h-[440px]"
        fixed-header
      >
        <template #[`item.quantity`]="{ value }">
          <span>{{ format(value) }}</span>
        </template>
        <template #[`item.totalPaid`]="{ value }">
          <span>
            {{ format(value) }}
            {{ selectedItem?.price.currency }}
          </span>
        </template>
        <template #[`item.actions`]="{ value }">
          <v-btn
            rounded="1"
            :disabled="value._id === selectedItem?._id"
            @click="selectedItem = value"
          >
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </template>
        <template #no-data>
          <p class="text-gray-500">No items in inventory.</p>
          <p>
            Here you can view the character's inventory, after they've bought
            stuff.
          </p>
        </template>
      </v-data-table>
    </div>
    <v-divider vertical class="mx-2" />
    <div v-if="selectedItem" class="flex-2 flex flex-col">
      <!-- Item Viewer -->
      <h2 class="text-lg font-bold mb-2">
        {{ selectedItem.name }}
      </h2>

      <!-- <v-image v-if="selectedItem.image" :src="selectedItem.image" cover /> -->

      <div class="flex-grow gap-2">
        <div class="flex items-center gap-2 h-full align-start">
          <v-expansion-panels bg-color="grey-darken-3" :model-value="[0]">
            <v-expansion-panel
              v-if="selectedItem.description"
              title="Description"
            >
              <v-expansion-panel-text>
                <p class="overflow-y-auto max-h-30">
                  {{ selectedItem.description }}
                </p>
              </v-expansion-panel-text>
            </v-expansion-panel>

            <v-expansion-panel
              v-if="selectedItem.price.adjusted.length > 1"
              title="Spending History"
            >
              <v-expansion-panel-text>
                <div class="flex flex-col max-h-30 overflow-y-auto">
                  <div
                    v-for="(adjustment, index) in selectedItem.price.adjusted"
                    :key="index"
                  >
                    <div class="flex justify-between items-center p-2">
                      <span>
                        {{ format(adjustment.price) }}
                        {{ selectedItem.price.currency }}
                      </span>

                      <span>&times;</span>

                      <span class="text-gray-400">
                        {{ format(adjustment.quantity) }} item{{
                          adjustment.quantity > 1 ? 's' : ''
                        }}
                      </span>

                      <span>
                        Total:
                        {{ format(adjustment.price * adjustment.quantity) }}
                        {{ selectedItem.price.currency }}
                      </span>
                    </div>
                    <v-divider class="mb-2 opacity-33!" />
                  </div>
                </div>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>

          <v-img
            v-if="selectedItem.image"
            :src="selectedItem.image"
            cover
            width="200"
          />
        </div>
      </div>

      <div v-if="isMe" class="h-fit flex-shrink flex gap-2 justify-center">
        <v-number-input
          v-if="(formattedItem?.quantity || 0) > 1"
          :label="`Sell Item${saleQuantity > 1 ? 's' : ''}`"
          hide-details
          control-variant="stacked"
          :min="1"
          :max="formattedItem?.quantity || 1"
          v-model="saleQuantity"
        />
        <v-tooltip location="top">
          <template #activator="{ props: tooltipProps }">
            <span
              v-bind="tooltipProps"
              :class="{ 'w-full': (formattedItem?.quantity || 0) <= 1 }"
            >
              <v-btn
                :disabled="!saleQuantity"
                color="red"
                rounded="1"
                class="mt-4"
                prepend-icon="mdi-cash-multiple"
                block
                @click="addToCart"
              >
                Sell Item{{ (formattedItem?.quantity || 1) > 1 ? '(s)' : '' }}
              </v-btn>
            </span>
          </template>

          <span v-if="!saleQuantity" class="text-red-500">
            Please select an amount to sell.
          </span>
          <span v-else class="flex flex-col gap-0 justify-center">
            <span class="text-center">
              {{ saleString }}
            </span>
            <span class="text-xs text-wrap max-w-xs text-center">
              (Note: This uses a sell cart as a confirmation step, in case you
              change your mind.)
            </span>
          </span>
        </v-tooltip>
      </div>
    </div>

    <div v-else class="flex-2">
      <h2 class="text-lg font-bold mb-2">Item Viewer</h2>
      <p>Here you can view details about a selected item.</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
  const props = defineProps<{
    character: Character;
    isMe: boolean;
    active?: number;
  }>();

  const format = new Intl.NumberFormat().format;

  const selectedItem = ref<InventoryItem | null>(null);

  const configStore = useConfigStore();
  const userStore = useUserStore();

  const { data: sellValue } = await configStore.fetchOne('sellValue');

  const formatItem = (item: InventoryItem) => ({
    item,
    ...item.price.adjusted.reduce(
      (acc, cur) => {
        acc.totalPaid = (acc.totalPaid || 0) + cur.price * cur.quantity;
        acc.quantity = (acc.quantity || 0) + cur.quantity;
        return acc;
      },
      { totalPaid: 0, quantity: 0 },
    ),
  });

  const formatItems = (items: InventoryItem[]) => {
    return items.map(formatItem);
  };

  const headers = [
    { title: 'Item Name', value: 'item.name', key: 'item.name' },
    { title: 'Quantity', value: 'quantity', key: 'quantity' },
    { title: 'Total Value', value: 'totalPaid', key: 'totalPaid' },
    { title: 'Examine', value: 'item', key: 'actions', sortable: false },
  ];

  const formattedItem = computed(() => {
    if (!selectedItem.value) return null;
    return formatItem(selectedItem.value);
  });

  const saleQuantity = ref(1);

  // Compute the total sale value based on the selected item and sell quantity,
  // starting from the most expensive price point.
  const saleTotal = computed(() => {
    if (!selectedItem.value) return 0;

    const priceData = selectedItem.value.price.adjusted.toSorted(
      (a, b) => b.price - a.price,
    );

    let remaining = saleQuantity.value;
    let totalSaleValue = 0;

    for (const price of priceData) {
      if (remaining <= 0) break;

      const quantityToSell = Math.min(remaining, price.quantity);
      totalSaleValue += quantityToSell * price.price;
      remaining -= quantityToSell;
    }

    return totalSaleValue;
  });

  const saleString = computed(() => {
    if (!formattedItem.value) return '';
    const salePercent = Number(sellValue.value?.value || 100);
    const salePercentDecimal = (isNaN(salePercent) ? 100 : salePercent) / 100;
    let ret = `Sell ${saleQuantity.value} item${saleQuantity.value > 1 ? 's' : ''} for `;
    if (sellValue.value?.value && !isNaN(salePercent) && salePercent !== 100) {
      ret += `${format(Math.round(saleTotal.value * salePercentDecimal))} ${formattedItem.value.item.price.currency} (${sellValue.value.value}% of total paid)`;
      return ret;
    }
    ret += `${format(saleTotal.value)} ${formattedItem.value.item.price.currency}`;
    return ret;
  });

  watch(
    () => props.active,
    () => (selectedItem.value = null),
  );

  watch(
    () => props.character.inventory,
    (newInventory) => {
      if (
        !selectedItem.value ||
        !newInventory.some((item) => item._id === selectedItem.value?._id)
      ) {
        selectedItem.value = null;
      }
      selectedItem.value =
        newInventory.find((item) => item._id === selectedItem.value?._id) ||
        null;
    },
    { immediate: true },
  );

  const addToCart = () => {
    if (!formattedItem.value) return;
    if (!saleQuantity.value || saleQuantity.value <= 0) return;

    const salePercent = Number(sellValue.value?.value || 100);
    const salePercentDecimal = (isNaN(salePercent) ? 100 : salePercent) / 100;

    const item: CartItem = {
      name: formattedItem.value.item.name,
      quantity: saleQuantity.value,
      character: props.character._id,
    };

    const price = {
      price: Math.round(saleTotal.value * salePercentDecimal),
      currency: selectedItem.value?.price.currency || 'Bits',
      limit: formattedItem.value.quantity,
      quantity: saleQuantity.value,
    };

    userStore.addToCart(item, price, 'sell');
  };
</script>
