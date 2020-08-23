<template>
  <v-form :class="character.form_type === 'Character' ? 'pa-2' : new_form ? 'pa-8' : 'pa-6'" v-model="form">
    <v-row justify="center" no-gutters v-if="character.form_type === 'Character'">
      <v-switch dense v-model="character.veteran" label="Veteran Character"></v-switch>
    </v-row>
    <v-row justify="center" align="center" no-gutters v-if="new_form || character.name.first">
      <v-col>
        <v-text-field v-model="character.name.first" label="First Name" placeholder="Character's First Name" dense></v-text-field>
        <v-text-field v-model="character.name.last" label="Surname" placeholder="Character's Last Name (Optional)" dense></v-text-field>
        <v-select dense :items="['Human', 'Digimon']" v-model="character.type" label="Type of Character" placeholder="Is this a Human or Digimon?"></v-select>
        <v-select
          dense
          v-model="class1"
          :items="classNames"
          label="Class"
          :required="classNames.length > 0"
          v-if="classNames.length > 0"
          :suffix="class1 ? classes[class1].description : ''"
          @change="subclass1 = ''"
        >
        </v-select>
        <v-select
          dense
          v-model="subclass1"
          label="Subclass"
          :items="classes[class1].subclasses"
          item-text="name"
          required
          v-if="character.type === 'Human' && class1 && classes[class1].subclasses.length"
          :suffix="subclass1 ? classes[class1].subclasses.find((obj) => obj.name === subclass1).description : ''"
          :autofocus="!!class1 && !class2"
          @change="subclass2 = subclass1 === subclass2 ? '' : subclass2"
        ></v-select>
        <v-select
          dense
          v-model="class2"
          :items="classNames"
          label="Second Class"
          :required="hybrid"
          v-if="character.type === 'Human' && hybrid && class1 && subclass1 && class2"
          :suffix="class2 ? classes[class2].description : ''"
          @change="subclass2 = ''"
        >
        </v-select>
        <v-select
          dense
          v-model="subclass2"
          label="Second Subclass"
          :items="classes[class2].subclasses.filter((obj) => obj.name !== subclass1)"
          item-text="name"
          required
          v-if="character.type === 'Human' && hybrid && class2 && subclass1 && classes[class2].subclasses.length && subclass2"
          :suffix="subclass2 ? classes[class2].subclasses.find((obj) => obj.name === subclass2).description : ''"
          :autofocus="!!class2"
        ></v-select>
        <v-btn :disabled="invalid()" block @click="submit()" color="primary">Submit</v-btn>
      </v-col>
    </v-row>
    <v-btn block color="red" class="w-74 my-4" @click="$emit('reset')">
      Go Back
    </v-btn>
    <!--v-btn v-if="editCharacter && edit" block @click="dialog.show = true" color="red" class="mt-4">Delete</v-btn-->
  </v-form>
</template>

<script lang="ts">
import { Vue, Component, Prop, Watch } from 'vue-property-decorator';
import { ADMIN_NEW_CHARACTER, ADMIN_UPDATE_CHARACTER, ADMIN_NEW_PARTNER, ADMIN_UPDATE_PARTNER } from '@/store/actions/admin';

@Component
export default class EditCharacter extends Vue {
  form = null;
  class1 = '';
  class2 = '';
  subclass1 = '';
  subclass2 = '';
  hybrid = true;
  @Prop() character!: unknown;
  @Prop() user!: unknown;
  @Prop() new_form!: boolean;
  @Prop() classes!: unknown;
  @Prop() classNames!: string[];
  @Prop() cls!: string[];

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
    if ((this.character as { form_type: string }).form_type === 'Character') {
      this.$store.dispatch(this.new_form ? ADMIN_NEW_CHARACTER : ADMIN_UPDATE_CHARACTER, { user: this.user, character: this.character }).then((data) => {
        this.$emit('edit', data.user);
        let character = (this.user as { characters: { _id: string }[] }).characters.find((character) => character._id === data.character._id);
        if (character) this.$emit('setup', character, 'Character');
        this.$swal('Success', `You have successfully ${this.new_form ? 'created a' : 'updated this'} Character`, 'success');
      });
    } else if ((this.character as { form_type: string }).form_type === 'Partner') {
      let character = (this.user as { characters: { _id: string }[] }).characters.find(
        (character) => character._id === (this.character as { character_id: string }).character_id
      );
      this.$store
        .dispatch(this.new_form ? ADMIN_NEW_PARTNER : ADMIN_UPDATE_PARTNER, { user: this.user, character: character, partner: this.character })
        .then((data) => {
          this.$emit('edit', data.user);
          let character = (this.user as { characters: { _id: string; partners: { _id: string }[] }[] }).characters.find(
            (character) => character._id === data.character._id
          );
          let partner;
          if (character) partner = character.partners.find((partner) => partner._id === data.partner._id);
          if (partner) this.$emit('setup', partner, 'Partner', character);
          this.$swal('Success', `You have successfully ${this.new_form ? 'created a' : 'updated this'} Partner`, 'success');
        });
    }
  }

  invalid(): boolean {
    const c = this.character as { name: { first: string; last?: string }; type: string };
    return !(c.name.first && c.type && c.type === 'Human' && this.class1 && this.subclass1) && !(c.name.first && c.type && c.type === 'Digimon');
  }

  @Watch('cls')
  setClasses(): void {
    if (this.cls) [this.class1, this.class2, this.subclass1, this.subclass2] = this.cls;
  }
}
</script>
