<template>
  <div class="human">
    <v-row align="center" justify="space-around">
      <v-switch v-model="veteran" label="Veteran Character" style="padding-right: 1em;"></v-switch>
      <v-switch v-model="line" label="Spirit/Biomerge Line" style="padding-right: 1em;"></v-switch>
      <v-switch v-model="hybrid" label="Hybrid" style="padding-right: 1em;"> </v-switch>
    </v-row>
    <v-row>
      <v-col>
        <v-text-field v-model="human.name" label="Name" hint="Your character has a name, right?" required> </v-text-field>
        <v-text-field v-model="human.age" label="Age" hint="How old or young your character is. We won't judge." required> </v-text-field>
        <v-select
          v-model="human.gender"
          :items="['Male', 'Female', 'Other']"
          label="Gender"
          hint="Pretty self-explanatory, hopefully."
          v-if="human.gender == null || (human.gender && (human.gender === 'Male' || human.gender === 'Female'))"
          @change="human.gender = human.gender === 'Other' ? '' : human.gender"
        ></v-select>
        <v-text-field
          v-model="human.gender"
          label="Gender"
          hint="Pretty self-explanatory, hopefully."
          :required="!(human.gender && human.gender !== 'Male' && human.gender !== 'Female')"
          v-else
          autofocus
        >
        </v-text-field>
        <v-select
          v-model="human.tamerClass"
          :items="classNames"
          label="Class"
          hint="Are you a Tamer, Hunter or Summoner? For more information about classes, please check the class information."
          required
          :suffix="human.tamerClass ? classes[human.tamerClass].description : ''"
          @change="human.subclass = ''"
          v-if="classes"
        >
        </v-select>
        <v-select
          v-model="human.subclass"
          label="Subclass"
          :items="classes[human.tamerClass].subclasses"
          item-text="name"
          :hint="`Please specify the evolution method your 
              ${human.tamerClass}
               will be starting out with.`"
          required
          v-if="human.tamerClass && classes[human.tamerClass].subclasses.length"
          :suffix="human.subclass ? classes[human.tamerClass].subclasses.find((obj) => obj.name === human.subclass).description : ''"
          autofocus
          @change="human.secondSubclass = human.subclass === human.secondSubclass ? '' : human.secondSubclass"
        ></v-select>
        <v-select
          v-model="human.secondClass"
          :items="classNames"
          label="Second Class"
          hint="Are you a Tamer, Hunter or Summoner? For more information about classes, please check the class information."
          :required="hybrid"
          v-if="hybrid && human.tamerClass && human.subclass"
          :suffix="human.secondClass ? classes[human.secondClass].description : ''"
          @change="human.secondSubclass = ''"
        >
        </v-select>
        <v-select
          v-model="human.secondSubclass"
          label="Second Subclass"
          :items="classes[human.secondClass].subclasses.filter((obj) => obj.name !== human.subclass)"
          item-text="name"
          :hint="`Please specify the evolution method your ${human.tamerClass}/${human.secondClass}
               will be starting out with.`"
          required
          v-if="hybrid && human.secondClass && human.subclass && classes[human.secondClass].subclasses.length"
          :suffix="human.secondSubclass ? classes[human.secondClass].subclasses.find((obj) => obj.name === human.secondSubclass).description : ''"
          autofocus
        ></v-select>
        <v-select
          v-model="human.veteran"
          :items="boards"
          label="From"
          hint="Which RPG was this Character From?"
          :persistent-hint="human.veteran == undefined"
          v-if="veteran"
          :required="veteran"
        ></v-select>
        <v-textarea
          rows="1"
          auto-grow
          v-model="human.appearance"
          label="Appearance"
          hint="Requires a description of what your character looks like. You may include a reference picture if you have one."
          required
          @blur="sendAppearance"
        >
        </v-textarea>
        <v-text-field v-model="human.line" label="Digivolution Line" hint="Only include this bit if you are a spirit user." v-if="line" :required="line">
        </v-text-field>
        <v-textarea
          rows="1"
          auto-grow
          v-model="human.personality"
          label="Personality"
          hint="Tell us about what your character is like. Requires a minimum of a paragraph."
          required
        >
        </v-textarea>
        <v-textarea
          rows="1"
          auto-grow
          v-model="human.history"
          label="History"
          hint="Tell us about how your character got to this point in their lives. This can include events from their childhood as well as how they became a Tamer. Requires a paragraph minimum."
          required
        >
        </v-textarea>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts">
import { Component, Prop, Vue } from 'vue-property-decorator';
import { HumanModel } from '@/models/models';
import { ROLE } from '@/models/nav';

@Component
export default class Human extends Vue {
  valid = false;
  veteran = false;
  boards = ['ANDC/Recoded/DCD', 'Digital Dreams'];
  line = false;
  classes: {
    [name: string]: {
      description: string;
      subclasses: { name: string; description: string }[];
    };
  } = {};
  classNames: string[] = [];
  hybrid = false;

  /*@Prop() human: HumanModel = {
    name: null,
    age: null,
    gender: null,
    tamerClass: null,
    subclass: null,
    line: null,
    appearance: null,
    personality: null,
    history: null
  };*/
  @Prop() human!: HumanModel;

  sendAppearance(): void {
    this.$emit('image-link');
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
      if ((!c.hidden || ROLE[(this.me as { role: string }).role as never] >= ROLE['Staff' as never]) && c.type === 'Human') {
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
.human {
  width: 100%;
  padding: 5px;
}
</style>
