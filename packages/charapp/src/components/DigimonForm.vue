<template>
  <div class="digimon">
    <v-row align="center" justify="space-around">
      <v-switch label="Include Appearance" class="pr-4" v-model="appearance" @change="image = appearance ? image : false" />
      <v-switch v-if="appearance" label="Include Image" class="pr-4" v-model="image" @change="toggle" />
      <v-switch label="Veteran Digimon" hint="Not needed if this is a Partner Digimon" persistent-hint class="pr-4" v-model="veteran" />
    </v-row>

    <v-row>
      <v-col>
        <v-text-field label="Nickname" hint="What does your Digimon go by? A nickname is required for Digimon." required v-model="digimon.nickname" />

        <v-select
          v-if="digimon.gender == null || (digimon.gender && (digimon.gender === 'Male' || digimon.gender === 'Female'))"
          :items="['Male', 'Female', 'Other']"
          label="Gender"
          hint="Pretty self-explanatory, hopefully."
          v-model="digimon.gender"
          @change="digimon.gender = digimon.gender === 'Other' ? '' : digimon.gender"
        />

        <v-text-field
          v-else
          label="Gender"
          hint="Pretty self-explanatory, hopefully."
          :required="!(digimon.gender && digimon.gender !== 'Male' && digimon.gender !== 'Female')"
          autofocus
          v-model="digimon.gender"
        />

        <v-select
          v-if="classNames.length > 0"
          :items="classNames"
          label="Subclass"
          hint="What type of Digimon is this?"
          :suffix="digimon.subclass ? classes[digimon.subclass].description : ''"
          :required="classNames"
          v-model="digimon.subclass"
        />

        <v-select
          v-if="veteran"
          :items="boards"
          label="From"
          hint="Which RPG was this Digimon From?"
          :persistent-hint="digimon.veteran == undefined"
          :required="veteran"
          v-model="digimon.veteran"
        />

        <v-text-field label="Main Form" hint="The form that your Digimon spends most of its time as." required v-model="digimon.mainForm" />

        <v-select
          :items="levels"
          label="Starting Form"
          hint="What level do you want to start at?"
          :suffix="levels && levels.indexOf(digimon?.starting as Level || '') > 3 ? 'This will require explicit staff approval.' : ''"
          v-model="digimon.starting"
        />

        <v-text-field label="Digivolution Line" hint="The Digivolution line that your Digimon will be using." required v-model="digimon.line" />

        <v-text-field
          v-if="appearance && image"
          label="Appearance"
          hint="A picture of your Digimon."
          :required="image"
          v-model="digimon.appearance"
          @blur="sendAppearance"
        />

        <v-textarea
          v-if="appearance && !image"
          rows="1"
          auto-grow
          label="Defining Marks"
          hint="Optional. Does your Digimon have any marks or unusual characteristics in any of its forms? Mention those here."
          :required="!image"
          v-model="digimon.defining"
        />

        <v-textarea
          rows="1"
          auto-grow
          label="Personality"
          hint="Tell us about what your Digimon is like. Requires a minimum of a paragraph."
          required
          v-model="digimon.personality"
        />

        <v-textarea
          rows="1"
          auto-grow
          label="History"
          hint="Tell us how your Digimon got to where they are today. Possible points of interest include how they met their Tamer if they have one."
          required
          v-model="digimon.history"
        />
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts" setup>
import { getStoreUtils } from '@fm-tools/core/composables';
import { Boards, Levels } from '@fm-tools/core/models';
import { PropType, watch, ref, readonly, unref } from 'vue';
import { DigimonModel, type Level } from '@fm-tools/core';

const props = defineProps({
  model: {
    type: Object as PropType<DigimonModel>,
    required: true,
  },
});

const emit = defineEmits(['image-link', 'update:model']);

const { setupClasses } = getStoreUtils();

const image = ref(false);
const appearance = ref(false);
const boards = readonly(Boards);
const veteran = ref(false);
const levels = readonly(Levels);
const { classes, classNames } = setupClasses('Digimon');
const digimon = ref({} as DigimonModel);

const sendAppearance = () => emit('image-link');

const toggle = () => {
  const digi = unref(digimon);
  if (digi.appearance && !unref(image)) {
    const tmp = digi.appearance;
    digimon.value.appearance = null;
    sendAppearance();
    digimon.value.appearance = tmp;
  } else if (digi.appearance) sendAppearance();
  digimon.value.image = unref(image);
};

watch(
  () => props.model,
  (value) => (digimon.value = value)
);
watch(digimon, (value) => emit('update:model', value));
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
.digimon {
  width: 100%;
  padding: 5px;
}
</style>
