<template>
  <div class="form">
    <v-btn block @click="add">Add {{ local ? pl.localized : pl.name }}</v-btn>
  </div>
</template>

<script lang="ts">
import { Component, Vue, Prop } from 'vue-property-decorator';
//import { Names } from '@/models/names';
//import { PowerLevels } from '@/models/powerlevels';

@Component({ components: {} })
export default class Form extends Vue {
  @Prop() pl!: { name: string; value: number; localized: string };
  @Prop() local?: boolean;
  //names = Names;
  //powers = PowerLevels;
  //levels = Object.keys(this.powers)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // .map((key: any) => this.powers[key])
  //.filter((value) => typeof value === 'string') as string[];
  //size = this.levels.length;

  add(): void {
    this.$emit('added', this.pl);
  }
}
</script>

<style scoped lang="scss">
div.form {
  display: inline;
}
</style>
