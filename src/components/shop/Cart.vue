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
              <td style="font-size: small;" :class="invalid ? 'red--text' : 'green--text'">
                {{ me.currencies[currency.name.toLowerCase()] - currency.sum }} {{ currency.name }} Left
              </td>
            </tr>
          </template>
        </v-data-table>
      </v-card-text>
      <v-divider></v-divider>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="primary" text :disabled="invalid" @click="submit">
          Purchase
        </v-btn>
        <v-btn text @click="closed">Continue Shopping</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { Vue, Component, Watch } from 'vue-property-decorator';
import { REMOVE_FROM_CART, EDIT_IN_CART, EMPTY_CART } from '@/store/actions/cart';
import { BUY_ITEMS } from '@/store/actions/characters';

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
  formattedCart: { name: string; price: number; num: number; currency: string; base: number; limit: number; item: unknown; veteran: boolean }[] = [];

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
    veteran: boolean;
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

  get me(): { currencies: { [name: string]: number } } {
    return this.$store.getters.getProfile;
  }

  get active(): { _id: string; veteran: boolean } {
    return this.$store.getters.getCharacter;
  }

  get invalid(): boolean {
    for (const currency of Object.values(this.total)) {
      if (currency.sum > this.me.currencies[currency.name.toLowerCase()]) return true;
    }
    return false;
  }

  format(): void {
    let ret = [];
    for (const i of this.cart) {
      ret.push({
        name: i.name,
        price: this.sum(i),
        num: this.num(i),
        currency: i.price.currency,
        base: i.price.base,
        limit: i.limit,
        item: i,
        veteran: i.veteran,
      });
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

  save(item: { name: string; price: number; num: number; currency: string; base: number; limit: number; item: unknown; veteran: boolean }): void {
    if (this.numQty <= 0 || (item.limit > 0 && this.numQty > item.limit)) return;
    else {
      const price = item.veteran && this.active.veteran ? Math.round(item.base * 0.8) : item.base;
      console.log(price, item, item.veteran);
      let ret = {
        name: item.name,
        price: {
          base: item.base,
          adjusted: {
            quantity: parseInt(this.numQty + ''),
            paid: price,
          },
        },
        limit: item.limit,
        veteran: item.veteran,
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

  submit(): void {
    this.$store.dispatch(BUY_ITEMS, { character: this.active._id, cart: this.formattedCart, total: this.total }).then((data) => {
      this.$swal('Success', 'You have successfully purchased these items!', 'success').then(() => {
        console.log(data);
        this.$store.commit(EMPTY_CART);
        this.show = false;
      });
    });
  }
}
</script>

<style lang="scss"></style>
