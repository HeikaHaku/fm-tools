<template>
  <v-list-item-content style="padding: 0;">
    <v-list-item-title>
      <v-row
        justify="space-between"
        align="center"
        style="padding-left: 15px; padding-right: 15px;"
      >
        {{ item.name }}
        <div style="width: 5.2em; display: inline-block;">
          <v-text-field
            class="no-counter shrink"
            placeholder="1"
            type="number"
            v-model="num"
            dense
            style="margin-top: 0.6em;"
            @change="check"
          >
            <template slot="append">
              <v-btn
                @click="pickCards(num)"
                color="secondary"
                small
                style="margin-bottom: 0.1em; margin-top: -0.2em;"
              >
                Buy
              </v-btn>
            </template>
          </v-text-field>
        </div>
      </v-row>
    </v-list-item-title>
  </v-list-item-content>
</template>

<script lang="ts">
import { Vue, Component, Prop } from 'vue-property-decorator';
import { ItemModel } from '../models/shop';

@Component
export default class Item extends Vue {
  @Prop() item!: ItemModel;
  @Prop() mode!: string;
  num = 1;

  check(): void {
    this.num =
      this.num < 1
        ? 1
        : this.num > this.item.limit
        ? this.item.limit == 0
          ? this.num > 999
            ? 999
            : this.num
          : this.item.limit
        : this.num > 999
        ? 999
        : this.num;
  }
}
</script>

<style scoped lang="scss">
.no-counter::v-deep input::-webkit-outer-spin-button,
.no-counter::v-deep input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
