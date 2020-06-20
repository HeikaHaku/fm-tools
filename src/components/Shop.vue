<template>
  <div class="shop">{{ shop }}</div>
</template>

<script lang="ts">
import { Component, Vue, Prop } from 'vue-property-decorator';
import ShopModel from '../models/shop';

@Component
export default class Shop extends Vue {
  @Prop() shop!: ShopModel;
  selected = false;

  selectedEmit() {
    this.$emit('selected', this.selected, this.shop.inventory);
  }
}
</script>

<style scoped lang="scss"></style>
