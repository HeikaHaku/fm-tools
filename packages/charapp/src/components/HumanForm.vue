<template>
  <div class="human">
    <v-row align="center" justify="space-around">
      <v-switch label="Veteran Character" class="pr-4" v-model="veteran" />
      <v-switch label="Spirit/Biomerge Line" class="pr-4" v-model="line" />
      <v-switch label="Hybrid" class="pr-4" v-model="hybrid" />
    </v-row>

    <v-row>
      <v-col>
        <v-text-field label="Name" hint="Your character has a name, right?" required v-model="human.name" />

        <v-text-field label="Age" hint="How old or young your character is. We won't judge." required v-model="human.age" />

        <v-select
          v-if="human.gender == null || (human.gender && (human.gender === 'Male' || human.gender === 'Female'))"
          :items="['Male', 'Female', 'Other']"
          label="Gender"
          hint="Pretty self-explanatory, hopefully."
          v-model="human.gender"
          @change="human.gender = human.gender === 'Other' ? '' : human.gender"
        />

        <v-text-field
          v-else
          label="Gender"
          hint="Pretty self-explanatory, hopefully."
          :required="!(human.gender && human.gender !== 'Male' && human.gender !== 'Female')"
          autofocus
          v-model="human.gender"
        />

        <v-select
          v-if="classes"
          :items="classNames"
          label="Class"
          hint="Are you a Tamer, Hunter or Summoner? For more information about classes, please check the class information."
          required
          :suffix="human.tamerClass ? classes[human.tamerClass].description : ''"
          v-model="human.tamerClass"
          @change="human.subclass = ''"
        />

        <v-select
          v-if="human.tamerClass && classes[human.tamerClass].subclasses.length"
          label="Subclass"
          :items="classes[human.tamerClass].subclasses"
          item-text="name"
          :hint="`Please specify the evolution method your 
              ${human.tamerClass}
               will be starting out with.`"
          required
          :suffix="human.subclass ? classes[human.tamerClass].subclasses.find((obj) => obj.name === human.subclass)?.description : ''"
          autofocus
          v-model="human.subclass"
          @change="human.secondSubclass = human.subclass === human.secondSubclass ? '' : human.secondSubclass"
        />

        <v-select
          v-if="hybrid && human.tamerClass && human.subclass"
          :items="classNames"
          label="Second Class"
          hint="Are you a Tamer, Hunter or Summoner? For more information about classes, please check the class information."
          :required="hybrid"
          :suffix="human.secondClass ? classes[human.secondClass].description : ''"
          v-model="human.secondClass"
          @change="human.secondSubclass = ''"
        />

        <v-select
          v-if="hybrid && human.secondClass && human.subclass && classes[human.secondClass].subclasses.length"
          label="Second Subclass"
          :items="classes[human.secondClass].subclasses.filter((obj) => obj.name !== human.subclass)"
          item-text="name"
          :hint="`Please specify the evolution method your ${human.tamerClass}/${human.secondClass}
               will be starting out with.`"
          required
          :suffix="human.secondSubclass ? classes[human.secondClass].subclasses.find((obj) => obj.name === human.secondSubclass)?.description : ''"
          autofocus
          v-model="human.secondSubclass"
        />

        <v-select
          v-if="veteran"
          :items="boards"
          label="From"
          hint="Which RPG was this Character From?"
          :persistent-hint="human.veteran == undefined"
          :required="veteran"
          v-model="human.veteran"
        />

        <v-textarea
          rows="1"
          auto-grow
          label="Appearance"
          hint="Requires a description of what your character looks like. You may include a reference picture if you have one."
          required
          v-model="human.appearance"
          @blur="sendAppearance"
        />

        <v-text-field v-if="line" label="Digivolution Line" hint="Only include this bit if you are a spirit user." :required="line" v-model="human.line" />

        <v-textarea
          rows="1"
          auto-grow
          label="Personality"
          hint="Tell us about what your character is like. Requires a minimum of a paragraph."
          required
          v-model="human.personality"
        />

        <v-textarea
          rows="1"
          auto-grow
          label="History"
          hint="Tell us about how your character got to this point in their lives. This can include events from their childhood as well as how they became a Tamer. Requires a paragraph minimum."
          required
          v-model="human.history"
        />
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts" setup>
import { getStoreUtils } from '@fm-tools/core/composables';
import { Boards } from '@fm-tools/core/models';
import { PropType, ref, watch, readonly } from 'vue';
import { HumanModel } from '@fm-tools/core';

const props = defineProps({
  model: {
    type: Object as PropType<HumanModel>,
    required: true,
  },
});

const emit = defineEmits(['image-link', 'update:model']);

const { setupClasses } = getStoreUtils();

const veteran = ref(false);
const boards = readonly(Boards);
const line = ref(false);
const { classes, classNames } = setupClasses('Human');
const hybrid = ref(false);

const human = ref({} as HumanModel);

const sendAppearance = () => emit('image-link');

watch(
  () => props.model,
  (value) => (human.value = value)
);

watch(human, (value) => emit('update:model', value));
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
.human {
  width: 100%;
  padding: 5px;
}
</style>
