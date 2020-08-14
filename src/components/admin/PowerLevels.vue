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

    <v-main style="padding: 0px 0px 0px 256px; height: 100%;">
      <v-container style="background: #2d2d2d;" fluid fill-height v-if="show_form">
        <v-row justify="center" align="center" style="height: 100%; position: relative;">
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
        <v-card-title class="headline lighten-2" primary-title>
          Delete Power Level
        </v-card-title>
        <v-card-text>
          Are you sure you want to delete this Power Level? This cannot be undone.
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red" text @click="deletePL()">
            Delete
          </v-btn>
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

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { POWER_LEVEL_REQUEST, CREATE_POWER_LEVEL, UPDATE_POWER_LEVEL, DELETE_POWER_LEVEL } from '@/store/actions/power-levels';

@Component
export default class EditFormulas extends Vue {
  drawer = null;
  pl = {
    name: '',
    value: 0,
    localized: '',
  };
  show_form = false;
  newPL = false;
  dialog = {
    show: false,
  };
  localized = true;

  mounted(): void {
    //Implement
    this.$store.dispatch(POWER_LEVEL_REQUEST);
  }

  get loading(): boolean {
    return this.$store.getters.authStatus === 'loading' && !this.$store.getters.isAuthenticated;
  }

  submit(): void {
    const fn = (stat: string) => {
      this.$swal('Success', `Power Level ${stat} Successfully.`, 'success').then(() => {
        this.pl = {
          name: '',
          value: 0,
          localized: '',
        };
        this.show_form = false;
        this.newPL = false;
      });
    };
    if (this.newPL) {
      this.$store.dispatch(CREATE_POWER_LEVEL, this.pl).then(() => fn('Created'));
    } else {
      this.$store.dispatch(UPDATE_POWER_LEVEL, this.pl).then(() => fn('Updated'));
    }
  }

  deletePL(): void {
    this.$store.dispatch(DELETE_POWER_LEVEL, this.pl.name).then(() => {
      this.dialog = {
        show: false,
      };
    });
  }

  get sortedList(): unknown[] {
    return this.$store.getters.getSortedPLs;
  }
}
</script>

<style lang="scss">
// required class
.formula-editor {
  // we dont use `language-` classes anymore so thats why we need to add background and text color manually
  background: #2d2d2d;
  color: #ccc;

  // you must provide font-family font-size line-height. Example:
  font-family: Fira code, Fira Mono, Consolas, Menlo, Courier, monospace;
  font-size: 14px;
  line-height: 1.5;
  padding: 5px;

  height: 90%;
}

.formula-editor-container {
  background: #2d2d2d;
  color: #ccc;
}

// optional class for removing the outline
.prism-editor__textarea:focus {
  outline: none;
}

.prism-editor__container {
  height: 100%;
}
</style>
