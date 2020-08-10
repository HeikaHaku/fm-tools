<template>
  <div class="epcalc">
    <v-row justify="center">
      <v-switch v-model="local" label="Use Localized Names?"></v-switch>
    </v-row>
    <v-row justify="center" style="padding-left: 2em; padding-right: 2em;">
      <v-col v-for="(i, index) in levels" :key="index">
        <Form :name="i" :local="local" @added="added"> </Form>
      </v-col>
    </v-row>
    <v-row justify="center" v-if="selected.length > 0">
      (Click to Remove Entries)
    </v-row>
    <v-row align="center" justify="center">
      <v-col v-for="(i, index) in selected" :key="index" cols="5">
        <v-btn block @click="remove(index)" title="Click to Remove">
          {{ local ? i : names[i] }}
        </v-btn>
      </v-col>
    </v-row>
    <v-row align="end" justify="center" v-if="selected.length > 1">
      <v-col cols="5" style="text-align: right;">Total: {{ cp }} CP</v-col>
      <v-col cols="2" align="center">|</v-col>
      <v-col cols="5" style="text-align: left;">EP Cost: {{ ep }}</v-col>
    </v-row>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'vue-property-decorator';
import Form from './Form.vue';
import { PowerLevels } from '@/models/powerlevels';
import { Names } from '@/models/names';
import * as funcs from '@/models/formulas';

@Component({ components: { Form } })
export default class Shops extends Vue {
  names = Names;
  powers = PowerLevels;
  levels = Object.keys(this.powers)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .map((key: any) => this.powers[key])
    .filter((value) => typeof value === 'string') as string[];
  EP = funcs.EPCost;
  CP = funcs.FormCP;
  local = true;
  selected: string[] = [];
  cp = 0;
  ep = 0;

  added(name: string): void {
    this.selected.push(name);
    this.calc();
  }

  remove(index: number): void {
    this.selected.splice(index, 1);
    this.calc();
  }

  calc(): void {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const power: any[] = [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    for (const i of this.selected) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const j: any = i as keyof typeof PowerLevels;
      power.push(this.powers[j]);
    }
    this.cp = this.CP(...power);
    this.calcEP();
  }

  calcEP(): void {
    this.ep = this.EP(this.cp);
  }
}
</script>

<style scoped lang="scss"></style>
