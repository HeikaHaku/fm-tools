<template>
  <div class="customDigi">
    <v-text-field label="Name" hint="The name of the Digimon form that you're making." required v-model="custom.name" />

    <v-text-field label="Level" hint="The level of the Digimon form." required v-model="custom.level" />

    <v-text-field label="Gender" hint="The ratio of male to female in the form." required v-model="custom.gender" />

    <v-text-field
      label="Divivolves To"
      hint="What it digivolves to, if at all. This can be a custom Digimon or a Digimon that already exists."
      required
      v-model="custom.to"
    />

    <v-text-field
      label="Digivolves From"
      hint="What it can digivolve from, if there is anything in particular. This can be a custom Digimon or a Digimon that already exists."
      required
      v-model="custom.from"
    />

    <v-textarea
      rows="1"
      auto-grow
      label="Appearance"
      hint="How the Digimon looks. You may provide a picture as well, but please provide a word description as well."
      required
      v-model="custom.appearance"
      @blur="sendAppearance"
    />

    <v-textarea
      rows="1"
      auto-grow
      label="Attacks"
      hint="The special attacks of your custom Digimon. Please give a description of what the attack does and looks like."
      required
      v-model="custom.attacks"
    />

    <v-text-field label="Abilities" hint="Any other abilities they may have. e.g, fly, teleport etc." required v-model="custom.abilities" />

    <v-textarea rows="1" auto-grow label="Other" hint="Any other information that might need to be known." required v-model="custom.other" />
  </div>
</template>

<script lang="ts" setup>
import { PropType, ref, watch } from 'vue';
import { CustomDigiModel } from '@fm-tools/core';

const props = defineProps({
  model: {
    type: Object as PropType<CustomDigiModel>,
    required: true,
  },
});

const emit = defineEmits(['image-link', 'update:model']);

const custom = ref({} as CustomDigiModel);

const sendAppearance = () => emit('image-link');

watch(
  () => props.model,
  (value) => (custom.value = value)
);

watch(custom, (value) => emit('update:model', value));
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
.customDigi {
  width: 100%;
  padding: 5px;
}
</style>
