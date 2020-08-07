<template>
  <!--v-card
      class="d-flex align-center"
      :color="active ? 'primary' : 'secondary'"
      height="200px"
      width="250px"
      max-width="250px"
      max-height="200px"
      @click="toggle"
    >
      <v-card-text>
        <div class="display-1 flex-grow-1 text-center">
          <v-slide-y-transition>
            <span v-if="active">Selected:<br /><br /></span>
          </v-slide-y-transition>
          {{ pack.name }}
        </div>
      </v-card-text>
    </v-card-->
  <div class="shop">
    <v-card
      class="d-flex align-center"
      :color="selected ? 'primary' : 'secondary'"
      height="200px"
      width="250px"
      max-width="250px"
      max-height="200px"
      @click="selectedEmit"
    >
      <v-card-text>
        <div class="display-1 flex-grow-1 text-center">
          <v-slide-y-transition>
            <span v-if="selected">Browsing:<br /><br /></span>
          </v-slide-y-transition>
          {{ shop.name }}
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>

<script lang="ts">
import { Component, Vue, Prop } from 'vue-property-decorator';
import { ShopModel } from '../models/shop';

@Component
export default class Shop extends Vue {
  @Prop() shop!: ShopModel;
  @Prop() selected!: boolean;

  selectedEmit(): void {
    this.$emit('selected', this.shop);
  }
}
</script>

<style scoped lang="scss">
* {
  user-select: none;
}
</style>
