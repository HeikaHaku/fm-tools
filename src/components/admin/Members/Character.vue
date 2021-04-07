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
    <v-btn block color="red" class="w-74 my-4" @click="$emit('reset')"> Go Back </v-btn>
    <!--v-btn v-if="editCharacter && edit" block @click="dialog.show = true" color="red" class="mt-4">Delete</v-btn-->
  </v-form>
</template>

<script lang="ts">
import { defineComponent, ref, PropType, watch } from 'vue';
import { ADMIN_NEW_CHARACTER, ADMIN_UPDATE_CHARACTER, ADMIN_NEW_PARTNER, ADMIN_UPDATE_PARTNER } from '@/store/actions/admin';
import { Character, Classes } from '@/composables/store';
import { useStore } from 'vuex';
import Swal from 'sweetalert2';

export default defineComponent({
  props: {
    character: {
      type: {} as PropType<Character>,
      required: true,
    },
    user: {
      type: Object,
      required: true,
    },
    new_form: {
      type: Boolean,
      required: true,
    },
    classes: {
      type: {} as PropType<Classes>,
      required: true,
    },
    classNames: {
      type: [] as PropType<string[]>,
      required: true,
    },
    cls: {
      type: [] as PropType<string[]>,
      required: true,
    },
  },
  setup(props, { emit }) {
    const store = useStore();

    const form = ref(null);
    const [class1, class2, subclass1, subclass2] = [ref(''), ref(''), ref(''), ref('')];
    const hybrid = ref(true);

    const submit = () => {
      props.character.classes = [];
      const cls1 = {
        class: class1.value,
        subclass: subclass1.value || undefined,
      };
      props.character.classes.push(cls1);
      if (class2.value) {
        const cls2 = {
          class: class2.value,
          subclass: subclass2.value || undefined,
        };
        props.character.classes.push(cls2);
      }
      if (props.character.form_type === 'Character') {
        store.dispatch(props.new_form ? ADMIN_NEW_CHARACTER : ADMIN_UPDATE_CHARACTER, { user: props.user, character: props.character }).then((data) => {
          emit('edit', data.user);
          let character = props.user.characters.find((character: { _id: any }) => character._id === data.character._id);
          if (character) emit('setup', character, 'Character');
          Swal.fire('Success', `You have successfully ${props.new_form ? 'created a' : 'updated this'} Character`, 'success');
        });
      } else if (props.character.form_type === 'Partner') {
        let character = props.user.characters.find((character: { _id: string | undefined }) => character._id === props.character.character_id);
        store.dispatch(props.new_form ? ADMIN_NEW_PARTNER : ADMIN_UPDATE_PARTNER, { user: props.user, character, partner: props.character }).then((data) => {
          emit('edit', data.user);
          let character = props.user.characters.find((character: { _id: any }) => character._id === data.character._id);
          let partner;
          if (character) partner = character.partners.find((partner: { _id: any }) => partner._id === data.partner._id);
          if (partner) emit('setup', partner, 'Partner', character);
          Swal.fire('Success', `You have successfully ${props.new_form ? 'created a' : 'updated this'} Partner`, 'success');
        });
      }
    };

    const invalid = () =>
      !(props.character.name.first && props.character.type && props.character.type === 'Human' && class1.value && subclass1.value) &&
      !(props.character.name.first && props.character.type && props.character.type === 'Digimon');

    const setClasses = () => {
      if (props.cls) [class1.value, class2.value, subclass1.value, subclass2.value] = props.cls;
    };

    watch(() => props.cls, setClasses);

    return {
      form,
      class1,
      class2,
      subclass1,
      subclass2,
      hybrid,
      submit,
      invalid,
      setClasses,
    };
  },
});
</script>
