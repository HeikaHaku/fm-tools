<template>
  <div class="form">
    <v-btn block @click="add">Add {{ local ? name : names[name] }}</v-btn>
    {{ names.length }}
  </div>
</template>

<script lang="ts">
import { Component, Vue, Prop } from 'vue-property-decorator';
import { Names } from '@/models/names';
import { PowerLevels } from '@/models/powerlevels';

@Component({ components: {} })
export default class Shops extends Vue {
  @Prop() name!: string;
  @Prop() local!: boolean;
  names = Names;
  powers = PowerLevels;
  levels = Object.keys(this.powers)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .map((key: any) => this.powers[key])
    .filter((value) => typeof value === 'string') as string[];
  size = this.levels.length;

  add(): void {
    this.$emit('added', this.name);
  }
}
</script>

<style scoped lang="scss">
div.form {
  display: inline;
}
</style>
