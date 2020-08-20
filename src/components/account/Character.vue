<template>
  <v-row align="center" justify="center" no-gutters>
    <v-card class="pa-8 elevation-2">
      <v-row align="center" justify="center">
        <center>
          <v-switch v-if="editCharacter" v-model="edit" label="Edit" @change="!edit ? setupCharacter() : false"></v-switch>
        </center>
      </v-row>
      <v-form v-model="form" style="min-width: 800px;">
        <v-text-field :disabled="!edit" :readonly="!edit" v-model="character.name.first" label="First Name" placeholder="Character's First Name"></v-text-field>
        <v-text-field
          :disabled="!edit"
          :readonly="!edit"
          v-model="character.name.last"
          label="Surname"
          placeholder="Character's Last Name (Optional)"
        ></v-text-field>
        <v-select
          :disabled="!edit"
          :readonly="!edit"
          :items="['Human', 'Digimon']"
          v-model="character.type"
          label="Type of Character"
          placeholder="Is this a Human or Digimon?"
        ></v-select>
        <v-select
          :disabled="!edit"
          :readonly="!edit"
          v-model="class1"
          :items="classNames"
          label="Class"
          hint="Are you a Tamer, Hunter or Summoner? For more information about classes, please check the class information."
          :required="classNames.length > 0"
          v-if="classNames.length > 0"
          :suffix="class1 ? classes[class1].description : ''"
          @change="subclass1 = ''"
        >
        </v-select>
        <v-select
          :disabled="!edit"
          :readonly="!edit"
          v-model="subclass1"
          label="Subclass"
          :items="classes[class1].subclasses"
          item-text="name"
          :hint="`Please specify the evolution method your 
              ${class1}
               will be starting out with.`"
          required
          v-if="class1 && classes[class1].subclasses.length"
          :suffix="subclass1 ? classes[class1].subclasses.find((obj) => obj.name === subclass1).description : ''"
          autofocus
          @change="subclass2 = subclass1 === subclass2 ? '' : subclass2"
        ></v-select>
        <v-select
          :disabled="!edit"
          :readonly="!edit"
          v-model="class2"
          :items="classNames"
          label="Second Class"
          hint="Are you a Tamer, Hunter or Summoner? For more information about classes, please check the class information."
          :required="hybrid"
          v-if="hybrid && class1 && subclass1"
          :suffix="class2 ? classes[class2].description : ''"
          @change="subclass2 = ''"
        >
        </v-select>
        <v-select
          :disabled="!edit"
          :readonly="!edit"
          v-model="subclass2"
          label="Second Subclass"
          :items="classes[class2].subclasses.filter((obj) => obj.name !== subclass1)"
          item-text="name"
          :hint="`Please specify the evolution method your ${class1}/${class2}
               will be starting out with.`"
          required
          v-if="hybrid && class2 && subclass1 && classes[class2].subclasses.length"
          :suffix="subclass2 ? classes[class2].subclasses.find((obj) => obj.name === subclass2).description : ''"
          autofocus
        ></v-select>
        <v-btn v-if="edit" :disabled="invalid()" block @click="submit()" color="primary">Submit</v-btn>
      </v-form>
    </v-card>
  </v-row>
</template>

<script lang="ts">
import { Vue, Component, Watch } from 'vue-property-decorator';
import { UPDATE_CHARACTER, SET_EDIT_CHARACTER, NEW_CHARACTER } from '@/store/actions/characters';
import { CLASS_REQUEST } from '@/store/actions/classes';

@Component
export default class Character extends Vue {
  form = null;
  edit = false;
  character: unknown = { name: { first: '', last: '' }, type: '' };
  classes: {
    [name: string]: {
      description: string;
      subclasses: { name: string; description: string }[];
    };
  } = {};
  classNames: string[] = [];
  class1 = '';
  class2 = '';
  subclass1 = '';
  subclass2 = '';
  hybrid = true;

  @Watch('character.type')
  setupClasses(): void {
    this.classes = {};
    this.classNames = [];
    for (const c of [
      ...(this.$store.getters.getClasses as { name: string; type: string; description: string; subclasses: { name: string; description: string }[] }[]),
    ]) {
      if (c.type === (this.character as { type: string }).type) {
        this.classes[c.name] = { description: c.description, subclasses: c.subclasses };
        this.classNames.push(c.name);
      } else continue;
    }
  }

  get editCharacter(): unknown {
    return this.$store.getters.getEditCharacter;
  }

  submit(): void {
    (this.character as { classes: unknown[] }).classes = [];
    const class1 = {
      class: this.class1,
      subclass: this.subclass1 || undefined,
    };
    (this.character as { classes: unknown[] }).classes.push(class1);
    if (this.class2) {
      const class2 = {
        class: this.class2,
        subclass: this.subclass2 || undefined,
      };
      (this.character as { classes: unknown[] }).classes.push(class2);
    }
    this.$store.dispatch(this.editCharacter ? UPDATE_CHARACTER : NEW_CHARACTER, this.character).then((data) => {
      this.$store.commit(SET_EDIT_CHARACTER, data.character);
      this.setupCharacter();
    });
    //this.$store.commit(SET_ACTIVE_CHARACTER, null);
  }

  invalid(): boolean {
    const c = this.character as { name: { first: string; last?: string }; type: string };
    return !(c.name.first && c.type && c.type === 'Human' && this.class1 && this.subclass1) && !(c.name.first && c.type && c.type === 'Digimon');
  }

  mounted(): void {
    this.$store.dispatch(CLASS_REQUEST).then(() => this.setupClasses());
    this.setupCharacter();
  }

  @Watch('editCharacter')
  setupNewCharacter(): void {
    if (!this.editCharacter) {
      this.edit = true;
      this.character = { name: { first: '', last: '' }, type: '' };
      this.classes = {};
      this.classNames = [];
      this.class1 = '';
      this.class2 = '';
      this.subclass1 = '';
      this.subclass2 = '';
    } else this.setupCharacter();
  }

  setupCharacter(): void {
    if (this.editCharacter) {
      this.edit = false;
      this.character = JSON.parse(JSON.stringify(this.editCharacter));
      const c = this.character as { classes: { class: string; subclass?: string }[] };
      if (c.classes.length < 1) (this.class1 = ''), (this.class2 = ''), (this.subclass1 = ''), (this.subclass2 = '');
      else {
        (this.class1 = c.classes[0].class), (this.subclass1 = c.classes[0].subclass || '');
        if (c.classes.length > 1) (this.class2 = c.classes[1].class), (this.subclass2 = c.classes[1].subclass || '');
      }
    } else this.setupNewCharacter();
  }
}
</script>

<style scoped lang="scss"></style>
