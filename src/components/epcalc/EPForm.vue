<template>
  <div class="form">
    <v-btn block @click="add">Add {{ local ? pl.localized : pl.name }}</v-btn>
  </div>
</template>

<script lang="ts" setup>
import type { PL } from 'fm-tools';
import { defineProps, defineEmits, PropType } from 'vue';

const props = defineProps({
  pl: {
    type: Object as PropType<PL>,
    required: true,
  },
  local: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['added']);

const add = () => emit('added', props.pl);
</script>

<style scoped lang="scss">
div.form {
  display: inline;
}
</style>
