<template>
  <v-dialog width="800" v-model="show">
    <v-card>
      <v-card-title>Shopping Cart</v-card-title>
      <v-card-text>
        <v-data-table :headers="headers" :items-per-page="itemsPerPage" v-model:items="flat">
          <template #[`item.num`]="props">
            <v-edit-dialog @save="save(props.item)" @open="open(props.item)">
              {{ props.item.num }}
              <template #input>
                <v-text-field class="no-counter" label="Edit" type="number" min="1" :max="props.item.limit || 999" autofocus single-line v-model="editNum" />
              </template>
            </v-edit-dialog>
          </template>

          <template #[`item.price`]="props">{{ props.item.price }} {{ props.item.currency }}</template>

          <template #[`item.remove`]="{ item }">
            <v-btn icon color="red" @click="remove_item(item)"><v-icon icon="mdi-delete" /></v-btn>
          </template>

          <template #[`body.append`]>
            <tr v-for="currency of total" :key="currency.name">
              <td>Total</td>
              <td>{{ currency.num }}</td>
              <td>{{ currency.sum }} {{ currency.name }}</td>
              <td class="after-purchase" :class="invalid ? 'red--text' : 'green--text'">
                {{ profile.currencies[currency.name] - currency.sum }} {{ currency.name }} Left
              </td>
            </tr>
          </template>
        </v-data-table>
      </v-card-text>
      <v-divider />
      <v-card-actions>
        <v-spacer />
        <v-btn color="primary" text :disabled="invalid" @click="submit">Purchase</v-btn>
        <v-btn text @click="closed">Continue Shopping</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
import { getStoreUtils, getUtils } from '@fm-tools/core/composables';
import { CartItem, CartTotals, Currency, FlatItem, InventoryItem } from '@fm-tools/core';
import { computed, ref, unref, watch } from 'vue';
import { useStore } from 'vuex';
import Swal from 'sweetalert2';
import { BUY_ITEMS, EDIT_IN_CART, EMPTY_CART } from '@fm-tools/core/store/actions';
import { cloneDeepWith } from 'lodash-es';

const emit = defineEmits(['closed']);

const store = useStore();

const show = ref(false);

const headers = ref([
  {
    text: 'Name',
    align: 'start',
    value: 'name',
  },
  {
    text: 'Qty',
    value: 'num',
  },
  {
    text: 'Price',
    value: 'price',
  },
  {
    text: 'Remove',
    value: 'remove',
    sortable: false,
  },
]);
const itemsPerPage = ref(5);
const editNum = ref(0);
const { cart, cartSize, activeCharacter, profile, remove_item } = getStoreUtils();
const { sum, num, flatten } = getUtils();

const total = computed(() =>
  cart.value.reduce(
    (totals, item) => {
      switch (item.price.currency) {
        case 'Bits':
          totals.Bits = {
            name: item.price.currency,
            sum: (totals.Bits?.sum || 0) + sum(item),
            num: (totals.Bits?.num || 0) + num(item),
          };
          return totals;
        case 'Digitokens':
          totals.Digitokens = {
            name: item.price.currency,
            sum: (totals.Digitokens?.sum || 0) + sum(item),
            num: (totals.Digitokens?.num || 0) + num(item),
          };
          return totals;
        default:
          return totals;
      }
    },
    {
      *[Symbol.iterator]() {
        for (const key in this) {
          yield this[key as Currency];
        }
      },
    } as CartTotals & { [Symbol.iterator](): IterableIterator<{ name: Currency; num: number; sum: number }> }
  )
);

const invalid = computed(() => {
  for (const currency of unref(total)) if (currency.sum > unref(profile).currencies[currency.name]) return true;
  return false;
});

const submit = () =>
  store.dispatch(BUY_ITEMS, { character: unref(activeCharacter), cart: unref(cart), total: unref(total) }).then(() =>
    Swal.fire('Success', 'Your purchase was completed.', 'success').then(() => {
      store.commit(EMPTY_CART);
      show.value = false;
    })
  );

const save = (item: FlatItem) => {
  const active = unref(activeCharacter);
  const edit = unref(editNum);
  if (edit <= 0 || (item.limit > 0 && edit > item.limit)) return;
  //const price = item.veteran && active.veteran ? Math.round(item.base * 0.8) : item.base;
  //if (item.item.price.adjusted.find((p) => p.price === item.price)) item.item.price.adjusted.find((p) => p.price === item.price).num = edit;

  //store.commit(EDIT_IN_CART, Object.assign(item.item, { price: { adjusted: [{ price: item.price, quantity: edit }] } } as CartItem));
  const customizer = (value: CartItem) => {
    const price = value.price.adjusted.filter((p) => p.price !== item.price);
    price.push({ price: item.price, quantity: edit });
    value.price.adjusted = price;
    return value;
  };
  store.commit(EDIT_IN_CART, cloneDeepWith(item.item, customizer));
};

const open = (item: FlatItem) => (editNum.value = item.num);

const flat = computed(() => flatten());

watch(cartSize, (value) => {
  if (value < 1) emit('closed');
});
</script>
