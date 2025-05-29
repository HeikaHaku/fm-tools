<template>
  <v-navigation-drawer
    location="right"
    width="400"
    class="px-4"
    temporary
    v-model="active"
  >
    <!-- Cart Header -->
    <template #prepend>
      <div
        class="flex justify-between items-center mb-4 border-b border-opacity-50"
      >
        <h2 class="text-xl font-semibold">Your Cart</h2>
        <v-btn icon variant="plain" @click="active = false">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </div>
    </template>

    <!-- Cart Items List -->
    <div class="space-y-4 overflow-y-auto pr-3 flex flex-col gap-3">
      <div
        v-for="(item, index) in items"
        :key="index"
        class="border border-opacity-50 rounded-lg pa-3 flex flex-col gap-2 shadow-sm items-center relative"
      >
        <div class="w-full">
          <div class="font-medium text-center flex w-full px-8">
            <span class="flex-grow h-fit!">Item: {{ item.item.name }}</span>
            <v-btn
              icon
              variant="plain"
              color="red"
              class="absolute! top-0 right-0"
              @click="userStore.removeFromCart(item.item, props.mode)"
            >
              <v-icon>mdi-delete</v-icon>
            </v-btn>
          </div>
          <div
            v-if="mode === 'buy'"
            :class="[
              'text-sm',
              'text-center',
              item.item.quantity > 1 ? '' : 'font-semibold',
            ]"
          >
            Price: {{ formatter(item.price.price) }} {{ item.price.currency }}
          </div>
        </div>
        <div>
          <div v-if="item.item.quantity > 1" class="text-sm text-center">
            Quantity: {{ item.item.quantity }}
          </div>
          <div v-if="item.item.quantity > 1" class="font-semibold">
            Subtotal:
            <span v-if="mode === 'buy'">
              {{ formatter(item.item.quantity * item.price.price) }}
              {{ item.price.currency }}
            </span>
            <span v-else>
              {{ formatter(item.price.price) }}
            </span>
          </div>
        </div>

        <div v-if="loggedIn" class="flex items-center gap-2 w-8/10">
          <v-select
            label="Character"
            item-value="_id"
            item-title="name.first"
            :items="characters"
            class="flex-1 w-full"
            density="compact"
            hide-details
            mandatory
            :disabled="mode === 'sell'"
            v-model="item.item.character"
          />
        </div>
      </div>
    </div>

    <template #append>
      <div class="border-t pt-4 mt-4 mb-4 border-opacity-50">
        <div class="flex flex-col">
          <div
            class="flex justify-between text-lg font-semibold align-center items-center content-center"
          >
            <span>Total:</span>
            <div>
              <span v-for="(amount, currency) in total" :key="currency">
                {{ formatter(amount!) }} {{ currency }}
              </span>
            </div>
          </div>

          <div
            v-for="(amount, currency) in total"
            :key="currency"
            class="flex justify-between text-lg font-semibold align-center items-center content-center"
          >
            <template v-if="currency in funds">
              Your {{ currency }}:
              <div>
                <span>{{ formatter(funds[currency]!) }}</span>
                &rightarrow;
                <span
                  :class="{
                    'text-red-500':
                      mode === 'buy' && funds[currency]! - amount! < 0,
                    'text-green-500': mode === 'sell',
                  }"
                >
                  {{
                    formatter(
                      funds[currency]! - amount! * (mode === 'sell' ? -1 : 1),
                    )
                  }}
                  {{ currency }}
                </span>
              </div>
            </template>
          </div>
        </div>
        <v-tooltip
          location="top"
          :open-on-hover="!(canPurchase && hasFunds)"
          :open-on-focus="!(canPurchase && hasFunds)"
        >
          <template #activator="{ props: tooltipProps }">
            <span v-bind="tooltipProps" :tabindex="canPurchase ? -1 : 0">
              <v-btn
                class="mt-4"
                color="primary"
                size="large"
                block
                :disabled="!canPurchase || !hasFunds"
                rounded="1"
                @click="completeTransaction"
              >
                <v-icon left>mdi-cart</v-icon>
                {{ mode === 'buy' ? 'Complete Purchase' : 'Sell Items' }}
              </v-btn>
            </span>
          </template>
          <template v-if="!loggedIn">
            <span>You need to be logged in to purchase items</span>
          </template>
          <template v-else-if="!canPurchase">
            <span>All items must have a character selected</span>
          </template>
          <template v-else-if="!hasFunds">
            <span>You lack the funds to complete this purchase</span>
          </template>
        </v-tooltip>

        <v-dialog class="max-w-[500px]" v-model="cartDialog">
          <template #activator="{ props: dialogProps }">
            <v-btn
              class="mt-2"
              color="red-lighten-1"
              size="large"
              block
              rounded="1"
              prepend-icon="mdi-trash-can"
              v-bind="dialogProps"
            >
              Empty Cart
            </v-btn>
          </template>

          <v-card>
            <v-card-title class="text-lg font-semibold text-wrap text-center">
              Are you sure you want to empty your cart?
            </v-card-title>

            <v-card-subtitle class="text-sm text-wrap text-center">
              This action cannot be undone. All items in your cart will be
              removed.
            </v-card-subtitle>
            <v-card-actions class="justify-center">
              <v-btn variant="text" rounded="1" @click="cartDialog = false">
                Cancel
              </v-btn>

              <v-btn
                color="red"
                variant="text"
                rounded="1"
                @click="userStore.clearCart(props.mode)"
              >
                Yes
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<script lang="ts" setup>
  const { loggedIn } = useUserSession();
  const userStore = useUserStore();

  const active = defineModel<boolean>('active', {
    required: true,
    default: false,
  });

  const props = defineProps<{
    mode: CartType;
  }>();

  const formatter = new Intl.NumberFormat().format;
  // const collator = new Intl.Collator(undefined, {
  //   numeric: true,
  //   sensitivity: 'base',
  // });

  const { cart: allCarts, cartSize: _cartSize } = storeToRefs(userStore);

  const cartDialog = ref(false);

  const cart = computed(() => allCarts.value[props.mode]);

  // const size = computed(() => cartSize.value[props.mode]);

  const items = computed(() =>
    Object.keys(cart.value.items).map((key) => ({
      item: cart.value.items[key]!,
      price: cart.value.prices[key]!,
    })),
  );

  const total = computed(() =>
    Object.values(cart.value.prices).reduce(
      (acc, price) => {
        acc[price.currency] =
          price.currency in acc
            ? acc[price.currency]! +
              price.price * (props.mode === 'sell' ? 1 : price.quantity)
            : price.price;
        return acc;
      },
      {} as { [key in Currency]?: number },
    ),
  );

  const characters = ref([] as Character[]);
  const funds = ref({} as { [key in Currency]?: number });

  const hasFunds = computed(() => {
    if (!loggedIn.value) return false;
    if (props.mode === 'sell') return true;

    return Object.entries(total.value).every(([currency, amount]) => {
      const userAmount = funds.value[currency as Currency];
      return userAmount !== undefined && userAmount >= amount;
    });
  });

  watchEffect(async () => {
    if (active.value && loggedIn.value) {
      const { data: user } = await userStore.fetchMe();
      characters.value = user.value?.characters || [];
      funds.value = user.value?.currencies || {};
    } else {
      characters.value = [];
      funds.value = {};
    }
  });

  watch(
    items,
    (newItems) => {
      if (newItems.length === 0) {
        active.value = false;
      }
    },
    { immediate: true },
  );

  const canPurchase = computed(() => {
    if (!loggedIn.value) return false;

    return items.value.every((item) => Boolean(item.item.character));
  });

  async function completeTransaction() {
    if (!loggedIn.value) return;

    const grouped = Object.groupBy(
      Object.values(cart.value.items),
      (item) => item.character!,
    );

    const cb = props.mode === 'buy' ? userStore.purchase : userStore.sell;

    let hasError = false;

    for (const [character, items] of Object.entries(grouped)) {
      const { error } = await cb('me', character, items!);

      if (error.value) {
        hasError = true;
        console.error(error.value);
      }
    }

    if (!hasError) {
      userStore.clearCart(props.mode);
      active.value = false;
    } else {
      // Handle error (e.g., show a notification)
      console.error('Transaction failed');
    }
  }
</script>
