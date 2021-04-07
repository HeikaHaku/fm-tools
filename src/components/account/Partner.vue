<template>
  <v-row align="center" justify="center" no-gutters>
    <v-card class="pa-8 elevation-2">
      <v-row align="center" justify="center">
        <center>
          <v-switch v-if="editPartner" v-model="edit" label="Edit" @change="!edit ? setupPartner() : false"></v-switch>
        </center>
      </v-row>
      <v-form v-model="form" style="min-width: 800px">
        <v-text-field :disabled="!edit" :readonly="!edit" v-model="partner.name.first" label="First Name" placeholder="Partner's First Name"></v-text-field>
        <v-text-field
          :disabled="!edit"
          :readonly="!edit"
          v-model="partner.name.last"
          label="Surname"
          placeholder="Partner's Last Name (Optional)"
        ></v-text-field>
        <v-select
          :disabled="!edit"
          :readonly="!edit"
          :items="['Human', 'Digimon']"
          v-model="partner.type"
          label="Type of Partner"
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
          :hint="`Please specify the the subclass your 
              ${class1}
               uses.`"
          required
          v-if="partner.type === 'Human' && class1 && classes[class1].subclasses.length"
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
          v-if="partner.type === 'Human' && hybrid && class1 && subclass1 && (edit || class2)"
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
          :hint="`Please specify the second subclass your ${class1}/${class2}
               uses.`"
          required
          v-if="partner.type === 'Human' && hybrid && class2 && subclass1 && classes[class2].subclasses.length && (edit || subclass2)"
          :suffix="edit && subclass2 ? classes[class2].subclasses.find((obj) => obj.name === subclass2).description : ''"
          autofocus
        ></v-select>
        <v-btn v-if="edit" :disabled="invalid()" block @click="submit()" color="primary">Submit</v-btn>
        <v-btn v-if="editPartner && edit" block @click="dialog.show = true" color="red" class="mt-4">Delete</v-btn>
      </v-form>
    </v-card>

    <v-dialog v-model="dialog.show" width="400">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title> Delete Partner </v-card-title>
        <v-card-text> Are you sure you want to delete this partner? This cannot be undone. </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red" text @click="deletePartner()"> Delete </v-btn>
          <v-btn text @click="dialog.show = false">Cancel</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script lang="ts">
import { defineComponent, ref, watch, onMounted } from 'vue';
import { UPDATE_PARTNER, SET_EDIT_PARTNER, NEW_PARTNER, DELETE_PARTNER, SET_ACTIVE_CHARACTER, SET_EDIT_CHARACTER } from '@/store/actions/characters';
import { CLASS_REQUEST } from '@/store/actions/classes';
import { ROLE } from '@/models/nav';
import { Classes, getStoreUtils } from '@/composables/store';
import { useStore } from 'vuex';

export default defineComponent({
  setup(_, { emit }) {
    const store = useStore();

    const form = ref(null);
    const edit = ref(false);
    const partner = ref({ name: { first: '', last: '' }, type: '', classes: [] as any[] });
    const classes = ref({} as Classes);
    const classNames = ref([] as string[]);
    const [class1, class2, subclass1, subclass2] = [ref(''), ref(''), ref(''), ref('')];
    const hybrid = ref(true);
    const dialog = ref({ show: false });

    const { classes: all_classes, activeCharacter: me, editCharacter, editPartner, setCharacter, setEditCharacter, setEditPartner } = getStoreUtils();

    const setupClasses = () => {
      classes.value = {};
      classNames.value = [];

      for (const c of all_classes.value) {
        if ((!c.hidden || ROLE[me.value.role] >= ROLE['Staff' as never]) && c.type === partner.value.type) {
          classes.value[c.name] = {
            description: c.description,
            subclasses: c.subclasses.filter((subclass: { hidden: any }) => !subclass.hidden || ROLE[me.value.role] >= ROLE['STAFF' as never]),
          };
          classNames.value.push(c.name);
        } else continue;
      }
    };

    const submit = () => {
      partner.value.classes = [];
      const cls1 = { class: class1.value, subclass: subclass1.value || undefined };
      partner.value.classes.push(cls1);
      if (class2.value) {
        const cls2 = { class: class2.value, subclass: subclass2.value || undefined };
        partner.value.classes.push(cls2);
      }
      store.dispatch(editPartner.value ? UPDATE_PARTNER : NEW_PARTNER, { character: editCharacter.value._id, partner: partner.value }).then((data) => {
        setEditPartner(data.partner);
        setupPartner();
        edit.value = false;
      });
      setEditCharacter(editCharacter.value);
    };

    const invalid = () => {
      const c = partner.value;
      return !(c.name.first && c.type && c.type === 'Human' && class1.value && subclass1.value) && !(c.name.first && c.type && c.type === 'Digimon');
    };

    const setupNewPartner = () => {
      if (!editPartner.value) {
        edit.value = true;
        partner.value = { name: { first: '', last: '' }, type: '', classes: [] as any[] };
        [class1.value, class2.value, subclass1.value, subclass2.value] = ['', '', '', ''];
      } else setupPartner();
    };

    const setupPartner = () => {
      [class1.value, class2.value, subclass1.value, subclass2.value] = ['', '', '', ''];
      edit.value = false;
      if (editPartner.value) {
        partner.value = JSON.parse(JSON.stringify(editPartner.value));
        const c = partner.value;
        if (c.classes.length < 1) [class1.value, class2.value, subclass1.value, subclass2.value] = ['', '', '', ''];
        else {
          [class1.value, subclass1.value] = [c.classes[0].class, c.classes[0].subclass || ''];
          if (c.classes.length > 1) [class2.value, subclass2.value] = [c.classes[1].class, c.classes[1].subclass || ''];
        }
      } else setupNewPartner();
    };

    const deletePartner = () => {
      store.dispatch(DELETE_PARTNER, { character: editCharacter.value._id, partner: editPartner.value._id }).then(() => {
        dialog.value.show = false;
        const character = JSON.parse(JSON.stringify(editCharacter.value));
        character.partners = character.partners.filter((partner: { _id: any }) => partner._id !== editPartner.value._id);
        setEditCharacter(character);
        setCharacter(character);
        setEditPartner(null);
        emit('deleted');
      });
    };

    onMounted(() => {
      store.dispatch(CLASS_REQUEST).then(() => setupClasses());
    });

    watch(editPartner, setupNewPartner);
    watch(() => partner.value.type, setupClasses);

    return {
      form,
      edit,
      partner,
      classes,
      classNames,
      class1,
      class2,
      subclass1,
      subclass2,
      hybrid,
      dialog,
      all_classes,
      me,
      editCharacter,
      editPartner,
      setCharacter,
      setEditCharacter,
      setEditPartner,
      setupClasses,
      submit,
      invalid,
      setupNewPartner,
      setupPartner,
      deletePartner,
    };
  },
});
</script>

<style scoped lang="scss"></style>
