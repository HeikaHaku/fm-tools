<template>
  <v-dialog v-model="show" width="800">
    <v-card>
      <v-card-title>Shopping Cart</v-card-title>
      <v-card-text>
        <v-data-table :headers="headers" :items.sync="formattedCart" :items-per-page="itemsPerPage">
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
            </tr>
          </template>
        </v-data-table>
      </v-card-text>
      <v-divider></v-divider>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="primary" text>
          Purchase
        </v-btn>
        <v-btn text @click="closed">Continue Shopping</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { Vue, Component, Watch } from 'vue-property-decorator';
import { REMOVE_FROM_CART, EDIT_IN_CART } from '@/store/actions/cart';

@Component
export default class Cart extends Vue {
  show = true;

  headers = [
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
  ];
  itemsPerPage = 5;
  numQty = 0;
  formattedCart: { name: string; price: number; num: number; currency: string; base: number; limit: number; item: unknown }[] = [];

  get cart(): {
    name: string;
    description: string;
    price: {
      base: number;
      adjusted: {
        paid: number;
        quantity: number;
      }[];
      currency: string;
    };
    image?: string;
    type: string;
    restriction?: string;
    limit: number;
  }[] {
    return this.$store.getters.getCart;
  }

  get cartSize(): number {
    return this.cart.length;
  }

  sum(item: {
    price: {
      base: number;
      adjusted: {
        paid: number;
        quantity: number;
      }[];
      currency: string;
    };
  }): number {
    let sum = 0;
    for (const i of item.price.adjusted) {
      sum += i.paid * i.quantity;
    }
    return sum;
  }

  num(item: {
    price: {
      base: number;
      adjusted: {
        paid: number;
        quantity: number;
      }[];
      currency: string;
    };
  }): number {
    let sum = 0;
    for (const i of item.price.adjusted) {
      sum += i.quantity;
    }
    return sum;
  }

  get total(): { [currency: string]: { name: string; num: number; sum: number } } {
    let sums: { [currency: string]: { name: string; num: number; sum: number } } = {};
    for (const item of this.formattedCart) {
      if (!sums[item.currency]) sums[item.currency] = { name: item.currency, num: 0, sum: 0 };
      sums[item.currency].sum += item.price;
      sums[item.currency].num += item.num;
    }

    return sums;
  }

  format(): void {
    let ret = [];
    for (const i of this.cart) {
      ret.push({ name: i.name, price: this.sum(i), num: this.num(i), currency: i.price.currency, base: i.price.base, limit: i.limit, item: i });
    }
    this.formattedCart = ret;
  }

  @Watch('show')
  closed(): void {
    this.$emit('closed');
    this.format;
  }

  print(...text: unknown[]): void {
    console.log(...text);
  }

  save(item: { name: string; price: number; num: number; currency: string; base: number; limit: number; item: unknown }): void {
    if (this.numQty <= 0 || (item.limit > 0 && this.numQty > item.limit)) return;
    else {
      let ret = {
        name: item.name,
        price: {
          base: item.base,
          adjusted: {
            quantity: parseInt(this.numQty + ''),
            paid: item.base,
          },
        },
        limit: item.limit,
      };
      this.$store.commit(EDIT_IN_CART, ret);
    }
    this.format();
    return;
  }

  cancel(): void {
    return;
  }

  open(item: { name: string; price: number; num: number; currency: string; base: number; item: unknown }): void {
    this.numQty = item.num;
    return;
  }

  close(): void {
    return;
  }

  remove(item: unknown): void {
    this.$store.commit(REMOVE_FROM_CART, item);
    this.format();
    if (this.formattedCart.length < 1) this.closed();
  }

  mounted(): void {
    this.format();
  }
}
</script>

<style lang="scss"></style>
