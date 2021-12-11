<template>
  <div class="epcalc">
    <v-row justify="center">
      <v-switch label="Use Localized Names" v-model="local" />
    </v-row>
    <v-row justify="center" class="px-8">
      <v-col v-for="(i, index) in store.getters.getSortedPLs" :key="index">
        <EPForm :pl="i" :local="local" @added="added" />
      </v-col>
    </v-row>
    <v-row v-if="selected.length > 0" justify="center"> (Click to Remove Digimon) </v-row>
    <v-row align="center" justify="center">
      <v-col v-for="(i, index) in selected" :key="index" cols="5">
        <v-btn block title="Click to Remove" @click="remove(index)">
          {{ local ? i.localized : i.name }}
        </v-btn>
      </v-col>
    </v-row>
    <v-row v-if="selected.length > 1" align="end" justify="center">
      <v-col class="mx-auto">
        <v-progress-circular v-if="store.getters.status === 'loading'" indeterminate />
        <span v-else>EP Cost: {{ ep }}</span>
      </v-col>
    </v-row>
    <v-row v-if="selected.length > 1" justify="center" class="px-10">
      <v-btn color="red" @click="remove()">Remove All</v-btn>
    </v-row>
  </div>
</template>

<script lang="ts" setup>
import { ref, Ref, onMounted } from 'vue';
import { useStore } from 'vuex';
import EPForm from './EPForm.vue';
import { POWER_LEVEL_REQUEST, EVALUATE_FORMULA } from '@fm-tools/core/store/actions';
import type { PL } from '@fm-tools/core';

const local = ref(true);
const selected: Ref<PL[]> = ref([]);
const ep = ref(0);

const store = useStore();

onMounted(() => store.dispatch(POWER_LEVEL_REQUEST));

const added = (pl: PL) => {
  selected.value.push(pl);
  calc();
};

const remove = (index?: number) => {
  if (Number.isInteger(index)) {
    if (selected.value.length <= 1) selected.value = [];
    else selected.value.splice(index as number, 1);
  } else selected.value = [];
  calc();
};

const calc = () => {
  if (selected.value.length > 1)
    store.dispatch(EVALUATE_FORMULA, { formula: 'EPCost', params: selected.value.map((pl) => pl.value) }).then((res) => (ep.value = res));
};
</script>
