<template>
  <div class="admin">
    <v-navigation-drawer v-model="drawer" absolute clipped>
      <v-progress-circular indeterminate v-if="$store.getters.getClassStatus === 'loading'"></v-progress-circular>
      <v-list v-else dense>
        <v-list-group v-for="(t, index) in types" :key="index">
          <template v-slot:activator>
            <v-list-item-content>
              <v-list-item-title v-text="t"></v-list-item-title>
            </v-list-item-content>
          </template>
          <v-list dense>
            <v-list-group
              v-for="(c, index) in list.filter((c) => c.type === t)"
              :key="index"
              @click="
                newForm = false;
                cls = c;
                original = c.name;
                show_form = true;
                form = 'Class';
              "
            >
              <template v-slot:activator>
                <v-list-item-content class="pl-4">
                  <v-list-item-title v-text="c.name"></v-list-item-title>
                </v-list-item-content>
              </template>
              <v-list-item
                v-for="(s, index) in c.subclasses"
                :key="index"
                @click="
                  newForm = false;
                  subclass = s;
                  s.class = c.name;
                  original = s.name;
                  show_form = true;
                  form = 'Subclass';
                "
                class="pl-12"
              >
                <v-list-item-title v-text="s.name"></v-list-item-title>
              </v-list-item>
              <v-list-item
                link
                @click="
                  show_form = true;
                  newForm = true;
                  subclass = {
                    name: '',
                    description: '',
                    class: c.name,
                    hidden: false,
                  };
                  form = 'Subclass';
                "
                class="pl-12"
              >
                <v-list-item-content>
                  <v-list-item-title>Add New Subclass</v-list-item-title>
                </v-list-item-content>
              </v-list-item>
            </v-list-group>
          </v-list>
          <v-list-item
            link
            @click="
              show_form = true;
              newForm = true;
              cls = {
                name: '',
                type: t,
                description: '',
                hidden: false,
              };
              form = 'Class';
            "
            class="pl-8"
            style="margin-top: -8px;"
          >
            <v-list-item-content>
              <v-list-item-title>Add New Class</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-group>
      </v-list>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%;">
      <v-container style="background: #2d2d2d;" fluid fill-height v-if="show_form">
        <v-row justify="center" align="center" style="height: 100%; position: relative;">
          <v-progress-circular indeterminate v-if="$store.getters.getClassStatus === 'loading'"></v-progress-circular>
          <v-card v-else class="pa-10" style="width: 70%; position: relative;">
            <v-form class="pa-10" v-if="form === 'Class'" style="width: 100%;">
              <v-row justify="center"><v-switch v-model="cls.hidden" label="Hidden Class"></v-switch></v-row>
              <v-text-field v-model="cls.name" label="Class Name" hint="Class Name" placeholder="Class Name" class="mb-4"></v-text-field>
              <v-text-field
                v-model="cls.description"
                label="Description"
                hint="A Short Description"
                placeholder="Describe This Class"
                class="mb-4"
              ></v-text-field>
              <center>
                <v-btn block color="primary" @click="submit('Class')" :disabled="!cls.name || !cls.type || !cls.description">
                  {{ newForm ? 'Add New Class' : 'Update Class' }}
                </v-btn>
                <br />
                <v-btn block color="red" @click="dialog = { show: true, type: 'Class' }" v-if="!newForm">Delete Class</v-btn>
              </center>
            </v-form>
            <v-form class="pa-10" v-else style="width: 100%;">
              <v-row justify="center"><v-switch v-model="subclass.hidden" label="Hidden Subclass"></v-switch></v-row>
              <v-text-field v-model="subclass.name" label="Subclass Name" hint="Subclass Name" placeholder="Subclass Name" class="mb-4"></v-text-field>
              <v-text-field
                v-model="subclass.description"
                label="Description"
                hint="A Short Description"
                placeholder="Describe This Subclass"
                class="mb-4"
              ></v-text-field>
              <center>
                <v-btn block color="primary" @click="submit('Subclass')" :disabled="!subclass.name || !subclass.description">
                  {{ newForm ? 'Add New Subclass' : 'Update Subclass' }}
                </v-btn>
                <br />
                <v-btn block color="red" @click="dialog = { show: true, type: 'Subclass' }" v-if="!newForm">Delete Subclass</v-btn>
              </center>
            </v-form>
          </v-card>
        </v-row>
      </v-container>
    </v-main>

    <v-dialog v-model="dialog.show" width="400">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title> Delete {{ dialog.type }} </v-card-title>
        <v-card-text> Are you sure you want to delete this {{ dialog.type }}? This cannot be undone. </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red" text @click="dialog.type === 'Class' ? deleteClass() : deleteSubclass()">
            Delete
          </v-btn>
          <v-btn
            text
            @click="
              dialog = {
                show: false,
                type: '',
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
import { DELETE_CLASS, DELETE_SUBCLASS, UPDATE_CLASS, CREATE_CLASS, CLASS_REQUEST, CREATE_SUBCLASS, UPDATE_SUBCLASS } from '@/store/actions/classes';

@Component
export default class EditFormulas extends Vue {
  drawer = null;
  cls = {
    name: '',
    type: '',
    description: '',
    hidden: false,
  };
  subclass = {
    name: '',
    description: '',
    class: '',
    hidden: false,
  };
  show_form = false;
  newForm = false;
  dialog = {
    show: false,
    type: '',
  };
  types = ['Human', 'Digimon'];
  form = '';
  original = '';

  mounted(): void {
    //Implement
    this.$store.dispatch(CLASS_REQUEST);
  }

  get loading(): boolean {
    return this.$store.getters.authStatus === 'loading';
  }

  submit(type: string): void {
    const fn = (stat: string) => {
      this.$swal('Success', `${type} ${stat} Successfully.`, 'success').then(() => {
        this.cls = {
          name: '',
          type: '',
          description: '',
          hidden: false,
        };
        this.subclass = {
          name: '',
          description: '',
          class: '',
          hidden: false,
        };
        this.show_form = false;
        this.newForm = false;
      });
    };
    const name = this.original;
    if (type === 'Class') {
      if (this.newForm) {
        this.$store.dispatch(CREATE_CLASS, this.cls).then(() => fn('Created'));
      } else {
        this.$store.dispatch(UPDATE_CLASS, { cls: this.cls, name: name }).then(() => fn('Updated'));
      }
    } else if (type === 'Subclass') {
      if (this.newForm) {
        this.$store.dispatch(CREATE_SUBCLASS, { cls: this.subclass.class, subclass: this.subclass }).then(() => fn('Created'));
      } else {
        this.$store.dispatch(UPDATE_SUBCLASS, { cls: this.subclass.class, subclass: this.subclass, name: name }).then(() => fn('Updated'));
      }
    }
  }

  deleteClass(): void {
    this.$store.dispatch(DELETE_CLASS, this.original).then(() => {
      this.dialog = {
        show: false,
        type: '',
      };
    });
  }

  deleteSubclass(): void {
    this.$store.dispatch(DELETE_SUBCLASS, { cls: this.subclass.class, subclass: this.original }).then(() => {
      this.dialog = {
        show: false,
        type: '',
      };
    });
  }

  get list(): unknown[] {
    return JSON.parse(JSON.stringify(this.$store.getters.getClasses));
  }
}
</script>

<style lang="scss"></style>
