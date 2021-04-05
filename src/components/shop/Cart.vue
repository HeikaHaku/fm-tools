<template>
  <v-dialog v-model="show" width="800">
    <v-card>
      <v-card-title>Shopping Cart</v-card-title>
      <v-card-text>
        <v-data-table :headers="headers" v-model:items="formattedCart" :items-per-page="itemsPerPage">
          <template v-slot:[`item.num`]="props">
            <v-edit-dialog @save="save(props.item)" @cancel="cancel" @open="open(props.item)" @close="close">
              {{ props.item.num }}
              <template v-slot:input>
                <v-text-field
                  class="no-counter"
                  v-model="numQty"
                  label="Edit"
                  type="number"
                  min="1"
                  :max="props.item.limit || 999"
                  autofocus
                  single-line
                ></v-text-field>
              </template>
            </v-edit-dialog>
          </template>
          <template v-slot:[`item.price`]="props">{{ props.item.price }} {{ props.item.currency }}</template>
          <template v-slot:[`item.remove`]="{ item }">
            <v-btn icon color="red" @click="remove(item)"><v-icon>mdi-delete</v-icon></v-btn>
          </template>
          <template v-slot:[`body.append`]>
            <tr v-for="currency of total" :key="currency.name">
              <td>Total</td>
              <td>{{ currency.num }}</td>
              <td>{{ currency.sum }} {{ currency.name }}</td>
              <td style="font-size: small" :class="invalid ? 'red--text' : 'green--text'">
                {{ me.currencies[currency.name.toLowerCase()] - currency.sum }} {{ currency.name }} Left
              </td>
            </tr>
          </template>
        </v-data-table>
      </v-card-text>
      <v-divider></v-divider>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="primary" text :disabled="invalid" @click="submit"> Purchase </v-btn>
        <v-btn text @click="closed">Continue Shopping</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { defineComponent, ref, computed, onMounted, watch } from 'vue';
import { REMOVE_FROM_CART, EDIT_IN_CART, EMPTY_CART } from '@/store/actions/cart';
import { BUY_ITEMS } from '@/store/actions/characters';
import { getStoreUtils } from '@/composables/store';
import { getUtils } from '@/composables/utils';
import { useStore } from 'vuex';
import Swal from 'sweetalert2';

type FCart = { name: string; price: number; num: number; currency: string; base: number; limit: number; item: unknown; veteran: boolean }[];

export default defineComponent({
  setup(props, { emit }) {
    const store = useStore();

    const show = ref(true);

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
    const numQty = ref(0);
    const formattedCart = ref([] as FCart);

    const { cart, cartSize, activeCharacter: active, profile: me } = getStoreUtils();
    const { print } = getUtils();

    const sum = (item: { price: { adjusted: any } }): number => {
      let sum = 0;
      for (const i of item.price.adjusted) sum += i.paid * i.quantity;
      return sum;
    };

    const num = (item: { price: { adjusted: any } }): number => {
      let sum = 0;
      for (const i of item.price.adjusted) sum += i.quantity;
      return sum;
    };

    const total = computed((): { [currency: string]: { name: string; num: number; sum: number } } => {
      let sums: { [currency: string]: { name: string; num: number; sum: number } } = {};
      for (const item of formattedCart.value) {
        if (!sums[item.currency]) sums[item.currency] = { name: item.currency, num: 0, sum: 0 };
        sums[item.currency].sum += item.price;
        sums[item.currency].num += item.num;
      }

      return sums;
    });

    const invalid = computed(() => {
      for (const currency of Object.values(total.value)) if (currency.sum > me.value.currencies[currency.name.toLowerCase()]) return true;
      return false;
    });

    const format = () => {
      let ret = [];
      for (const i of cart.value as any[]) {
        ret.push({
          name: i.name,
          price: sum(i),
          num: num(i),
          currency: i.price.currency,
          base: i.price.base,
          limit: i.limit,
          item: i,
          veteran: i.veteran,
        });
      }
      formattedCart.value = ret;
    };

    const closed = () => {
      emit('closed');
      format();
    };
    watch(show, closed);

    const save = (item: { limit: number; veteran: any; base: number; name: any }) => {
      if (numQty.value <= 0 || (item.limit > 0 && numQty.value > item.limit)) return;
      else {
        const price = item.veteran && active.value.veteran ? Math.round(item.base * 0.8) : item.base;
        let ret = {
          name: item.name,
          price: {
            base: item.base,
            adjusted: {
              quantity: parseInt(numQty.value + ''),
              paid: price,
            },
          },
          limit: item.limit,
          veteran: item.veteran,
        };

        store.commit(EDIT_IN_CART, ret);
      }

      format();
      return;
    };

    const cancel = () => {};

    const open = (item: { num: number }) => (numQty.value = item.num);

    const close = () => {};

    const remove = (item: any) => {
      store.commit(REMOVE_FROM_CART, item);
      format();
      if (formattedCart.value.length < 1) closed();
    };

    const submit = () => {
      store.dispatch(BUY_ITEMS, { character: active.value._id, cart: cart.value, total: total.value }).then(() => {
        Swal.fire('Success', 'You have successfully purchased these items!', 'success').then(() => {
          store.commit(EMPTY_CART);
          show.value = false;
        });
      });
    };

    onMounted(() => format());

    return {
      show,
      headers,

      itemsPerPage,
      numQty,
      formattedCart,

      cart,
      cartSize,
      active,
      me,

      print,

      sum,
      num,

      total,
      invalid,
      format,

      closed,
      save,
      cancel,
      open,
      close,
      remove,

      submit,
    };
  },
});
</script>

<style lang="scss"></style>
