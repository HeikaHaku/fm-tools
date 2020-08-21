<template>
  <div class="digimon">
    <v-row align="center" justify="space-around">
      <v-switch v-model="appearance" label="Include Appearance" style="padding-right: 1em;" @change="image = appearance ? image : false"></v-switch>
      <v-switch v-model="image" v-if="appearance" label="Include Image" style="padding-right: 1em;" @change="toggle"></v-switch>
      <v-switch
        v-model="veteran"
        label="Veteran Digimon"
        hint="Not needed if this digimon is a Partner Digimon."
        persistent-hint
        style="padding-right: 1em;"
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
import { Component, Prop, Vue } from 'vue-property-decorator';
import { DigimonModel } from '@/models/models';
import { ROLE } from '@/models/nav';

@Component
export default class Digimon extends Vue {
  valid = false;
  image = false;
  appearance = false;
  boards = ['ANDC/Recoded/DCD', 'Digital Dreams'];
  veteran = false;

  levels = ['Egg', 'Fresh/Baby I', 'In-Training/Baby II', 'Rookie/Child', 'Champion/Adult', 'Ultimate/Perfect', 'Mega/Ultimate', 'Ultra/Super Ultimate'];

  /*@Prop() digimon: DigimonModel = {
    nickname: null,
    gender: null,
    mainForm: null,
    line: null,
    defining: null,
    personality: null,
    history: null
  };*/
  @Prop() digimon!: DigimonModel;
  /*subclasses: {
    name: string;
    description: string;
  }[] = cls['Digimon'];*/
  classes: {
    [name: string]: {
      description: string;
      subclasses: { name: string; description: string }[];
    };
  } = {};
  classNames: string[] = [];

  sendAppearance(): void {
    this.$emit('image-link');
  }

  toggle(): void {
    if (this.digimon.appearance && !this.image) {
      const tmp = this.digimon.appearance;
      this.digimon.appearance = null;
      this.sendAppearance();
      this.digimon.appearance = tmp;
    }
    if (this.image && this.digimon.appearance) this.sendAppearance();
    this.digimon.image = this.image;
  }

  mounted(): void {
    for (const c of [
      ...(this.$store.getters.getClasses as {
        name: string;
        type: string;
        description: string;
        hidden: boolean;
        subclasses: { name: string; description: string; hidden: boolean }[];
      }[]),
    ]) {
      if ((!c.hidden || ROLE[(this.me as { role: string }).role as never] >= ROLE['Staff' as never]) && c.type === 'Digimon') {
        this.classes[c.name] = {
          description: c.description,
          subclasses: c.subclasses.filter((subclass) => !subclass.hidden || ROLE[(this.me as { role: string }).role as never] >= ROLE['Staff' as never]),
        };
        this.classNames.push(c.name);
      }
    }
  }

  get me(): unknown {
    return (this.$store.getters.isAuthenticated && this.$store.getters.getProfile) || { role: 'Member' };
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
.digimon {
  width: 100%;
  padding: 5px;
}
</style>
