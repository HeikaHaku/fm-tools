<template>
  <div class="epcalc">
    <v-row justify="center">
      <v-switch v-model="local" label="Use Localized Names?"></v-switch>
    </v-row>
    <v-row justify="center" style="padding-left: 2em; padding-right: 2em">
      <v-col v-for="(i, index) in $store.getters.getSortedPLs" :key="index">
        <Form :pl="i" :local="local" @added="added"> </Form>
      </v-col>
    </v-row>
    <v-row justify="center" v-if="selected.length > 0"> (Click to Remove Entries) </v-row>
    <v-row align="center" justify="center">
      <v-col v-for="(i, index) in selected" :key="index" cols="5">
        <v-btn block @click="remove(index)" title="Click to Remove">
          {{ local ? i.localized : i.name }}
        </v-btn>
      </v-col>
    </v-row>
    <v-row align="end" justify="center" v-if="selected.length > 1">
      <v-col style="text-align: center">
        <v-progress-circular indeterminate v-if="$store.getters.getFormulaStatus === 'loading'"></v-progress-circular>
        <span v-else>EP Cost: {{ ep }}</span>
      </v-col>
    </v-row>
    <v-row justify="center" v-if="selected.length > 1" class="px-10">
      <v-btn @click="remove()" color="red">Remove All</v-btn>
    </v-row>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'vue-property-decorator';
import Form from './Form.vue';
import { POWER_LEVEL_REQUEST } from '@/store/actions/power-levels';
import { EVALUATE_FORMULA } from '@/store/actions/formulas';

@Component({ components: { Form } })
export default class EPCalc extends Vue {
  local = true;
  selected: { name: string; value: number; localized: string }[] = [];
  ep = 0;

  added(pl: { name: string; value: number; localized: string }): void {
    this.selected.push(pl);
    this.calc();
  }

  remove(index?: number): void {
    if (!(typeof index === 'number')) this.selected = [];
    else this.selected.splice(index, 1);
    this.calc();
  }

  mounted(): void {
    this.$store.dispatch(POWER_LEVEL_REQUEST);
  }

  calc(): void {
    if (this.selected.length > 1)
      this.$store
        .dispatch(EVALUATE_FORMULA, {
          formula: 'EPCost',
          params: this.selected.map((pl) => pl.value),
        })
        .then((res) => {
          this.ep = res;
        });
  }
}
</script>

<style scoped lang="scss"></style>
