<template>
  <div class="form">
    <v-btn block @click="add">Add {{ local ? pl.localized : pl.name }}</v-btn>
  </div>
</template>

<script lang="ts">
import { PropType, defineComponent } from 'vue';

type PL = { name: string; value: number; localized: string };

export default defineComponent({
  props: {
    pl: {
      type: Object as PropType<PL>,
      required: true,
    },
    local: {
      type: Boolean,
      default: false,
    },
  },
  setup(props, { emit }) {
    return {
      add: () => emit('added', props.pl),
    };
  },
});
</script>

<style scoped lang="scss">
div.form {
  display: inline;
}
</style>
