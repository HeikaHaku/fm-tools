<template>
  <div class="shops">
    <Shops />
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'vue-property-decorator';
import Shops from '@/components/shop/Shops.vue';

@Component({ components: { Shops } })
export default class ShopsView extends Vue {}
</script>
