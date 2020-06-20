<template>
  <div class="shops">
    <div v-for="(i, index) in shops.shopList" :key="index">
      <Shop :shop="i" @selected="selected"></Shop>
    </div>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'vue-property-decorator';
import Shop from './Shop.vue';
import ShopModel from '../models/shop';

@Component({ components: { Shop } })
export default class Shops extends Vue {
  shops: {
    [key: string]: ShopModel[];
  } = require('@/models/shops.json');
  inventory: ShopModel[] = [];

  selected(shop: ShopModel) {
    console.log(shop);
  }
}
</script>

<style lang="scss" scoped></style>
