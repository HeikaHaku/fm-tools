<template>
  <v-dialog v-model="show" width="848">
    <v-card>
      <v-card-title>New Character</v-card-title>
      <v-card-text>
        <v-row align="center" justify="center" no-gutters>
          <v-form v-model="form" style="min-width: 800px">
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
        <v-btn color="primary" text @click="submit()"> Submit </v-btn>
        <v-btn text @click="closed">Cancel</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { defineComponent, watch, ref, onMounted } from 'vue';
import { NEW_CHARACTER, SET_ACTIVE_CHARACTER } from '@/store/actions/characters';
import { CLASS_REQUEST } from '@/store/actions/classes';
import { ROLE } from '@/models/nav';
import { Classes, getStoreUtils } from '@/composables/store';
import { useStore } from 'vuex';

export type Character = {
  name: {
    first: string;
    last?: string;
  };
  type: string;
  classes: {
    class: string;
    subclass?: string;
  }[];
  _id?: string;
};

export default defineComponent({
  setup(_, { emit }) {
    const store = useStore();

    const form = ref(null);
    const show = ref(true);
    const character = ref({
      name: {
        first: '',
        last: '',
      },
      type: '',
      classes: [],
    } as Character);
    const classes = ref({} as Classes);
    const classNames = ref([] as string[]);
    const [class1, class2, subclass1, subclass2] = [ref(''), ref(''), ref(''), ref('')];
    const hybrid = ref(true);

    const { classes: classList, activeCharacter: me } = getStoreUtils();

    const setupClasses = () => {
      classes.value = {};
      classNames.value = [];

      for (const c of classList.value) {
        if (!c.hidden || (ROLE[me.value.role] >= ROLE['Staff' as never] && c.type === character.value.type)) {
          classes.value[c.name] = {
            description: c.description,
            subclasses: c.subclasses.filter((subclass: { hidden: any }) => !subclass.hidden || ROLE[me.value.role] >= ROLE['Staff' as never]),
          };
          classNames.value.push(c.name);
        } else continue;
      }
    };

    const submit = () => {
      character.value.classes = [];
      const cls1 = {
        class: class1.value,
        subclass: subclass1.value || undefined,
      };
      character.value.classes.push(cls1);
      if (class2.value) {
        const cls2 = {
          class: class2.value,
          subclass: subclass2.value || undefined,
        };
        character.value.classes.push(cls2);
      }

      store.dispatch(NEW_CHARACTER, character.value);
      store.commit(SET_ACTIVE_CHARACTER, null);
      show.value = false;
    };

    const invalid = () =>
      !(character.value.name.first && character.value.type && character.value.type === 'Human' && class1.value && subclass1.value) &&
      !(character.value.name.first && character.value.type && character.value.type === 'Digimon');

    const closed = () => emit('closed');

    onMounted(() => store.dispatch(CLASS_REQUEST));

    watch(() => character.value.type, setupClasses);
    watch(show, closed);

    return {
      form,
      show,
      character,
      classes,
      classNames,
      class1,
      class2,
      subclass1,
      subclass2,
      hybrid,
      classList,
      me,
      setupClasses,
      submit,
      invalid,
      closed,
    };
  },
});
</script>

<style scoped lang="scss"></style>
