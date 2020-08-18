<template>
  <div class="customDigi">
    <v-text-field v-model="custom.name" label="Name" hint="The name of the Digimon form that you're making." required> </v-text-field>
    <v-text-field v-model="custom.level" label="Level" hint="The level of the Digimon form." required> </v-text-field>
    <v-text-field v-model="custom.gender" label="Gender" hint="The ratio of male to female in the form." required> </v-text-field>
    <v-text-field
      v-model="custom.to"
      label="Divivolves To"
      hint="What it digivolves to, if at all. This can be a custom Digimon or a Digimon that already exists."
      required
    >
    </v-text-field>
    <v-text-field
      v-model="custom.from"
      label="Digivolves From"
      hint="What it can digivolve from, if there is anything in particular. This can be a custom Digimon or a Digimon that already exists."
      required
    >
    </v-text-field>
    <v-textarea
      rows="1"
      auto-grow
      v-model="custom.appearance"
      label="Appearance"
      hint="How the Digimon looks. You may provide a picture as well, but please provide a word description as well."
      required
      @blur="sendAppearance"
    >
    </v-textarea>
    <v-textarea
      rows="1"
      auto-grow
      v-model="custom.attacks"
      label="Attacks"
      hint="The special attacks of your custom Digimon. Please give a description of what the attack does and looks like."
      required
    >
    </v-textarea>
    <v-text-field v-model="custom.abilities" label="Abilities" hint="Any other abilities they may have. e.g, fly, teleport etc." required> </v-text-field>
    <v-textarea rows="1" auto-grow v-model="custom.other" label="Other" hint="Any other information that might need to be known." required> </v-textarea>
  </div>
</template>

<script lang="ts">
import { Component, Prop, Vue } from 'vue-property-decorator';
import { CustomDigiModel } from '@/models/models';

@Component
export default class CustomDigi extends Vue {
  /*@Prop() public custom: CustomDigiModel = {
    name: null,
    level: null,
    gender: null,
    to: null,
    from: null,
    appearance: null,
    attacks: null,
    abilities: null,
    other: null
  };*/
  @Prop() custom!: CustomDigiModel;

  sendAppearance(): void {
    this.$emit('image-link');
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
.customDigi {
  width: 100%;
  padding: 5px;
}
</style>
