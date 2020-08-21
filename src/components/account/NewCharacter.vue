<template>
  <v-dialog v-model="show" width="848">
    <v-card>
      <v-card-title>New Character</v-card-title>
      <v-card-text>
        <v-row align="center" justify="center" no-gutters>
          <v-form v-model="form" style="min-width: 800px;">
            <v-text-field v-model="character.name.first" label="First Name" placeholder="Character's First Name"></v-text-field>
            <v-text-field v-model="character.name.last" label="Surname" placeholder="Character's Last Name (Optional)"></v-text-field>
            <v-select :items="['Human', 'Digimon']" v-model="character.type" label="Type of Character" placeholder="Is this a Human or Digimon?"></v-select>
            <v-select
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
          </v-form>
        </v-row>
      </v-card-text>
      <v-divider></v-divider>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="primary" text @click="submit()">
          Submit
        </v-btn>
        <v-btn text @click="closed">Cancel</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { Vue, Component, Watch } from 'vue-property-decorator';
import { NEW_CHARACTER, SET_ACTIVE_CHARACTER } from '@/store/actions/characters';
import { CLASS_REQUEST } from '@/store/actions/classes';
import { ROLE } from '@/models/nav';

@Component
export default class NewCharacter extends Vue {
  form = null;
  show = true;
  character: {
    name: {
      first: string;
      last?: string;
    };
    type: string;
    classes: {
      class: string;
      subclass?: string;
    }[];
  } = {
    name: {
      first: '',
      last: '',
    },
    type: '',
    classes: [],
  };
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
      ...(this.$store.getters.getClasses as {
        name: string;
        type: string;
        description: string;
        hidden: boolean;
        subclasses: { name: string; description: string; hidden: boolean }[];
      }[]),
    ]) {
      if ((!c.hidden || ROLE[(this.me as { role: string }).role as never] >= ROLE['Staff' as never]) && c.type === (this.character as { type: string }).type) {
        this.classes[c.name] = {
          description: c.description,
          subclasses: c.subclasses.filter((subclass) => !subclass.hidden || ROLE[(this.me as { role: string }).role as never] >= ROLE['Staff' as never]),
        };
        this.classNames.push(c.name);
      } else continue;
    }
  }

  get me(): unknown {
    return this.$store.getters.getProfile;
  }

  submit(): void {
    this.character.classes = [];
    const class1 = {
      class: this.class1,
      subclass: this.subclass1 || undefined,
    };
    this.character.classes.push(class1);
    if (this.class2) {
      const class2 = {
        class: this.class2,
        subclass: this.subclass2 || undefined,
      };
      this.character.classes.push(class2);
    }
    this.$store.dispatch(NEW_CHARACTER, this.character);
    this.$store.commit(SET_ACTIVE_CHARACTER, null);
    this.show = false;
  }

  invalid(): boolean {
    return (
      !(this.character.name.first && this.character.type && this.character.type === 'Human' && this.class1 && this.subclass1) &&
      !(this.character.name.first && this.character.type && this.character.type === 'Digimon')
    );
  }

  @Watch('show')
  closed(): void {
    this.$emit('closed');
  }

  mounted(): void {
    this.$store.dispatch(CLASS_REQUEST);
  }

  /*mounted(): void {
    this.$store.dispatch(CHARACTER_REQUEST);
  }*/
}
</script>

<style scoped lang="scss"></style>
