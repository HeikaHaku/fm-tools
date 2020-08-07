<template>
  <v-container fluid fill-height>
    <v-row align="start" :justify="selectedShop ? 'center' : 'space-around'">
      <v-col :cols="selectedShop ? '5' : '12'" align="center">
        <div v-for="(i, index) in shops.shopList" :key="index">
          <Shop
            :shop="i"
            @selected="selected"
            :selected="selectedShop && selectedShop.name === i.name"
          ></Shop>
        </div>
      </v-col>
      <v-divider vertical inset v-if="selectedShop"></v-divider>
      <v-col v-if="selectedShop" cols="5">
        <v-row justify="center">
          <v-list style="padding: 0px; border-radius: 15px;">
            <span v-for="(item, index) in selectedShop.inventory" :key="index">
              <v-list-item>
                <Item :item="item" mode="shop"></Item>
              </v-list-item>
              <v-divider
                v-if="index < selectedShop.inventory.length - 1"
              ></v-divider>
            </span>
          </v-list>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { Component, Vue } from 'vue-property-decorator';
import Item from './Item.vue';
import Shop from './Shop.vue';
import { ShopModel } from '../models/shop';

@Component({ components: { Shop, Item } })
export default class Shops extends Vue {
  shops: {
    [key: string]: ShopModel[];
  } = require('@/models/shops.json');
  selectedShop: ShopModel | null = null;

  selected(shop: ShopModel): void {
    this.selectedShop = this.selectedShop === shop ? null : shop;
  }
}
</script>

<style lang="scss" scoped>
.shops {
  height: 100%;
}
</style>
