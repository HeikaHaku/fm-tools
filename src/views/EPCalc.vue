<template>
  <div class="epcalc">
    <EPCalc />
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'vue-property-decorator';
import EPCalc from '@/components/epcalc/EPCalc.vue';

@Component({ components: { EPCalc } })
export default class EPCalcView extends Vue {}
</script>
