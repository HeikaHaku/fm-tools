<template>
  <div class="charapp">
    <CharApp />
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'vue-property-decorator';
import CharApp from '@/components/charapp/CharApp.vue';

@Component({ components: { CharApp } })
export default class CharAppView extends Vue {}
</script>
