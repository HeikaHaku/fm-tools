<template>
  <div class="digimon">
    <v-row align="center" justify="space-around">
      <v-switch v-model="appearance" label="Include Appearance" style="padding-right: 1em" @change="image = appearance ? image : false"></v-switch>
      <v-switch v-model="image" v-if="appearance" label="Include Image" style="padding-right: 1em" @change="toggle"></v-switch>
      <v-switch
        v-model="veteran"
        label="Veteran Digimon"
        hint="Not needed if this digimon is a Partner Digimon."
        persistent-hint
        style="padding-right: 1em"
      ></v-switch>
    </v-row>
    <v-row>
      <v-col>
        <v-text-field v-model="digimon.nickname" label="Nickname" hint="What does your Digimon go by? A nickname is required for Digimon." required>
        </v-text-field>
        <v-select
          v-model="digimon.gender"
          :items="['Male', 'Female', 'Other']"
          label="Gender"
          hint="Pretty self-explanatory, hopefully."
          v-if="digimon.gender == null || (digimon.gender && (digimon.gender === 'Male' || digimon.gender === 'Female'))"
          @change="digimon.gender = digimon.gender === 'Other' ? '' : digimon.gender"
        ></v-select>
        <v-text-field
          v-model="digimon.gender"
          label="Gender"
          hint="Pretty self-explanatory, hopefully."
          :required="!(digimon.gender && digimon.gender !== 'Male' && digimon.gender !== 'Female')"
          v-else
          autofocus
        >
        </v-text-field>
        <v-select
          v-model="digimon.subclass"
          :items="classNames"
          label="Subclass"
          hint="What type of Digimon is this?"
          :suffix="digimon.subclass ? classes[digimon.subclass].description : ''"
          v-if="classNames.length > 0"
          :required="classNames"
        ></v-select>
        <v-select
          v-model="digimon.veteran"
          :items="boards"
          label="From"
          hint="Which RPG was this Digimon From?"
          :persistent-hint="digimon.veteran == undefined"
          v-if="veteran"
          :required="veteran"
        ></v-select>
        <v-text-field v-model="digimon.mainForm" label="Main Form" hint="The form that your Digimon spends most of its time as." required> </v-text-field>
        <v-select
          v-model="digimon.starting"
          :items="levels"
          label="Starting Form"
          hint="What level do you want to start at?"
          :suffix="levels && levels.indexOf(digimon.starting) > 3 ? 'This will require explicit staff approval.' : ''"
        ></v-select>
        <v-text-field v-model="digimon.line" label="Digivolution Line" hint="The Digivolution line that your Digimon will be using." required> </v-text-field>
        <v-text-field
          v-model="digimon.appearance"
          label="Appearance"
          hint="A picture of your Digimon."
          :required="image"
          v-if="appearance && image"
          @blur="sendAppearance"
        ></v-text-field>
        <v-textarea
          rows="1"
          auto-grow
          v-model="digimon.defining"
          label="Defining Marks"
          hint="Optional. Does your Digimon have any marks or unusual characteristics in any of its forms? Mention those here."
          :required="!image"
          v-if="appearance && !image"
        >
        </v-textarea>
        <v-textarea
          rows="1"
          auto-grow
          v-model="digimon.personality"
          label="Personality"
          hint="Tell us about what your Digimon is like. Requires a minimum of a paragraph."
          required
        >
        </v-textarea>
        <v-textarea
          rows="1"
          auto-grow
          v-model="digimon.history"
          label="History"
          hint="Tell us how your Digimon got to where they are today. Possible points of interest include how they met their Tamer if they have one."
          required
        >
        </v-textarea>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, PropType, onMounted } from 'vue';
import { DigimonModel } from '@/models/models';
import { ROLE } from '@/models/nav';
import { Classes, getStoreUtils } from '@/composables/store';

export default defineComponent({
  props: {
    digimon: {
      type: Object as PropType<DigimonModel>,
      required: true,
    },
  },
  setup(props, { emit }) {
    const valid = ref(false);
    const image = ref(false);
    const appearance = ref(false);
    const boards = ref([['ANDC/Recoded/DCD', 'Digital Dreams']]);
    const veteran = ref(false);

    const levels = ref([
      'Egg',
      'Fresh/Baby I',
      'In-Training/Baby II',
      'Rookie/Child',
      'Champion/Adult',
      'Ultimate/Perfect',
      'Mega/Ultimate',
      'Ultra/Super Ultimate',
    ]);

    const classes = ref({} as Classes);
    const classNames = ref([] as string[]);

    const { classes: classList, activeCharacter: me } = getStoreUtils();

    const sendAppearance = () => emit('image-link');

    const toggle = () => {
      if (props.digimon.appearance && image.value) {
        const tmp = props.digimon.appearance;
        props.digimon.appearance = null;
        sendAppearance();
        props.digimon.appearance = tmp;
      }
      if (image.value && props.digimon.appearance) sendAppearance();
      props.digimon.image = image.value;
    };

    onMounted(() => {
      for (const c of [...classList.value]) {
        if ((!c.hidden || ROLE[me.value.role] >= ROLE['Staff' as never]) && c.type === 'Digimon') {
          classes.value[c.name] = {
            description: c.description,
            subclasses: c.subclasses.filter((subclass: { hidden: any }) => !subclass.hidden || ROLE[me.value.role] >= ROLE['Staff' as never]),
          };
          classNames.value.push(c.name);
        }
      }
    });

    return {
      valid,
      image,
      appearance,
      boards,
      veteran,
      levels,
      classes,
      classNames,
      me,
      toggle,
    };
  },
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
.digimon {
  width: 100%;
  padding: 5px;
}
</style>
