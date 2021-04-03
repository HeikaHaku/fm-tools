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
import { defineComponent, ref, onMounted } from 'vue';
import { useStore } from 'vuex';
import Form from './Form.vue';
import { POWER_LEVEL_REQUEST } from '@/store/actions/power-levels';
import { EVALUATE_FORMULA } from '@/store/actions/formulas';

export default defineComponent({
  components: {
    Form,
  },
  setup() {
    const local = ref(true);
    const selected = ref([] as { name: string; value: number; localized: string }[]);
    const ep = ref(0);

    const store = useStore();

    onMounted(() => store.dispatch(POWER_LEVEL_REQUEST));

    const added = (pl: { name: string; value: number; localized: string }) => {
      selected.value.push(pl);
      calc();
    };

    const remove = (index: number) => {
      /*if (!!index)
      if (!index) selected.value = [];*/
      if (selected.value.length <= 1) selected.value = [];
      else selected.value.splice(index, 1);
      calc();
    };

    const calc = () => {
      if (selected.value.length > 1)
        store
          .dispatch(EVALUATE_FORMULA, {
            formula: 'EPCost',
            params: selected.value.map((pl) => pl.value),
          })
          .then((res) => (ep.value = res));
    };

    return {
      local,
      selected,
      ep,
      added,
      remove,
      calc,
    };
  },
});
</script>

<style scoped lang="scss"></style>
