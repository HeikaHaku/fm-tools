<template>
  <div class="admin">
    <v-navigation-drawer v-model="drawer" absolute clipped>
      <v-progress-circular indeterminate v-if="$store.getters.authStatus === 'loading'"></v-progress-circular>
      <v-list v-else dense>
        <v-list-item>
          <v-switch v-model="localized" label="Use Localized Names"></v-switch>
        </v-list-item>
        <v-list-item
          link
          v-for="(i, index) in sortedList"
          @click="
            newPL = false;
            pl = i;
            show_form = true;
          "
          :key="index"
        >
          <v-list-item-content>
            <v-list-item-title>{{ localized ? i.localized : i.name }}</v-list-item-title>
          </v-list-item-content>
          <v-list-item-action
            link
            @click="
              dialog = {
                show: true,
              }
            "
          >
            <v-icon right color="red">mdi-delete</v-icon>
          </v-list-item-action>
        </v-list-item>
        <v-list-item
          link
          @click="
            show_form = true;
            newPL = true;
            pl = {
              name: '',
              value: 0,
              localized: '',
            };
          "
        >
          <v-list-item-action>
            <v-icon>mdi-plus</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>Add New Power Level</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%">
      <v-container style="background: #2d2d2d" fluid fill-height v-if="show_form">
        <v-row justify="center" align="center" style="height: 100%; position: relative">
          <v-progress-circular indeterminate v-if="$store.getters.authStatus === 'loading'"></v-progress-circular>
          <v-card v-else class="pa-10">
            <v-form class="pa-10">
              <v-text-field v-model="pl.name" label="Name" hint="Non-Localized" placeholder="Name (Non-Localized)" class="mb-4"></v-text-field>
              <v-text-field v-model="pl.value" label="Power Level" hint="Power Level" placeholder="PowerLevel" type="number" class="mb-4"></v-text-field>
              <v-text-field v-model="pl.localized" label="Localized Name" hint="E.G. Rookie" placeholder="Localized Name" class="mb-4"></v-text-field>
              <v-btn color="primary" @click="submit">{{ newPL ? 'Add New Power Level' : 'Update Power Level' }}</v-btn>
            </v-form>
          </v-card>
        </v-row>
      </v-container>
    </v-main>

    <v-dialog v-model="dialog.show" width="400">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title> Delete Power Level </v-card-title>
        <v-card-text> Are you sure you want to delete this Power Level? This cannot be undone. </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red" text @click="deletePL()"> Delete </v-btn>
          <v-btn
            text
            @click="
              dialog = {
                show: false,
              }
            "
            >Cancel</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { useStore } from 'vuex';
import { POWER_LEVEL_REQUEST, CREATE_POWER_LEVEL, UPDATE_POWER_LEVEL, DELETE_POWER_LEVEL } from '@/store/actions/power-levels';
import { getStoreUtils } from '@/composables/store';
import Swal from 'sweetalert2';

const store = useStore();
const { loading, sortedPLs: sortedList } = getStoreUtils();

const drawer = ref(false);
const pl = ref({
  name: '',
  value: 0,
  localized: '',
});
const show_form = ref(false);
const newPL = ref(false);
const dialog = ref({ show: false });
const localized = ref(true);

const submit = () => {
  const fn = (stat: string) => {
    Swal.fire('Success', `Power level ${stat} Successfully.`, 'success').then(() => {
      pl.value = { name: '', value: 0, localized: '' };
      show_form.value = false;
      newPL.value = false;
    });
  };
  if (newPL.value) store.dispatch(CREATE_POWER_LEVEL, pl.value).then(() => fn('Created'));
  else store.dispatch(UPDATE_POWER_LEVEL, pl.value).then(() => fn('Updated'));
};

const deletePL = () => store.dispatch(DELETE_POWER_LEVEL, pl.value.name).then(() => (dialog.value = { show: false }));

onMounted(() => store.dispatch(POWER_LEVEL_REQUEST));
</script>

<style lang="scss"></style>
