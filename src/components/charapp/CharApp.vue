<template>
  <div id="charapp">
    <v-form ref="form" v-model="valid" :lazy-validation="lazy">
      <v-tabs v-model="tab" class="elevation-2" dark grow>
        <v-tab v-for="i in types" :key="i" :href="`#tab-${i}`" @click="snackbar = false">
          {{ i }}
        </v-tab>
        <v-tab v-if="humans.length + digimon.length + customDigi.length > 0" href="#tab-Output">
          Output
        </v-tab>

        <v-tab-item v-for="i in tabs" :key="i" :value="'tab-' + i">
          <v-card flat tile v-if="i !== 'Output'">
            <v-btn block color="secondary" @click="data[i].add"> Add {{ i }} </v-btn>
            <v-row align="center">
              <v-item-group v-model="data[i].window" class="shrink ml-6" mandatory tag="v-flex">
                <v-item v-for="n in data[i].obj" :key="n.id" v-slot:default="{ active, toggle }">
                  <div>
                    <v-btn :input-value="active" icon @click="toggle">
                      <v-icon>mdi-record</v-icon>
                    </v-btn>
                  </div>
                </v-item>
              </v-item-group>
              <v-col>
                <v-window v-model="data[i].window" class="elevation-1" vertical>
                  <v-window-item v-for="n in data[i].obj" :key="n.id">
                    <v-card flat>
                      <v-card-text>
                        <v-row class="mb-4" align="start" justify="start">
                          <v-col :cols="tab === 'tab-' + i && data[i].window == data[i].obj.indexOf(n) && n.imageLink ? 9 : 12">
                            <Human :human="n" @image-link="n.imageLink = isLink(n)" v-if="tab === 'tab-Human'"></Human>
                            <Digimon :digimon="n" @image-link="n.imageLink = isLink(n)" v-else-if="tab === 'tab-Digimon'"></Digimon>
                            <CustomDigi :custom="n" @image-link="n.imageLink = isLink(n)" v-else-if="tab === 'tab-Custom Digimon'"></CustomDigi>
                          </v-col>
                          <v-col
                            v-if="tab === 'tab-' + i && data[i].window == data[i].obj.indexOf(n) && n.imageLink"
                            align="center"
                            :cols="n.imageLink ? 3 : 0"
                          >
                            <img width="200px" :src="n.imageLink" />
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>

                    <v-btn
                      block
                      @click="
                        dialog = {
                          show: true,
                          model: data[i].name,
                          index: data[i].obj.indexOf(n),
                        }
                      "
                      color="red"
                    >
                      Delete
                    </v-btn>
                  </v-window-item>
                </v-window>
              </v-col>
            </v-row>
          </v-card>
          <v-card flat tile v-else>
            <v-btn
              v-if="getOutput()"
              block
              @click="
                copyToClipboard('#normal');
                snackbarText = 'Copied to Clipboard.';
                snackbar = true;
              "
            >
              Copy To Clipboard
            </v-btn>
            <v-textarea rows="1" auto-grow id="normal" v-if="getOutput()" :value="getOutput()" readonly class="px-4"></v-textarea>
            <v-btn
              v-if="getCustomDigiOutput()"
              block
              @click="
                copyToClipboard('#custom');
                snackbarText = 'Copied Custom Digimon to Clipboard.';
                snackbar = true;
              "
            >
              Copy Custom Digimon To Clipboard
            </v-btn>
            <v-textarea rows="1" auto-grow id="custom" v-if="getCustomDigiOutput()" :value="getCustomDigiOutput()" readonly class="px-4"></v-textarea>
            <v-snackbar v-model="snackbar">
              {{ snackbarText }}
              <v-btn text @click="snackbar = false">
                Close
              </v-btn>
            </v-snackbar>
          </v-card>
        </v-tab-item>
      </v-tabs>
    </v-form>
    <v-dialog v-model="dialog.show" width="400">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title>
          Delete Profile
        </v-card-title>
        <v-card-text>
          Are you sure you want to delete this profile? This cannot be undone.
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="red"
            text
            @click="
              dialog.model === 'humans'
                ? (humans = deleteForm(humans, 'Human', dialog.index))
                : dialog.model == 'digimon'
                ? (digimon = deleteForm(digimon, 'Digimon', dialog.index))
                : (customDigi = deleteForm(customDigi, 'Custom Digimon', dialog.index))
            "
          >
            Delete
          </v-btn>
          <v-btn
            text
            @click="
              dialog = {
                show: false,
                model: null,
                modelName: null,
                index: -1,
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
import { Component, Vue } from 'vue-property-decorator';
import Human from './Human.vue';
import Digimon from './Digimon.vue';
import CustomDigi from './CustomDigi.vue';
import { Model } from '@/models/models';
import { HumanModel } from '@/models/models';
import { DigimonModel } from '@/models/models';
import { CustomDigiModel } from '@/models/models';
import { CLASS_REQUEST } from '@/store/actions/classes';

@Component({
  components: {
    Human,
    Digimon,
    CustomDigi,
  },
})
export default class CharApp extends Vue {
  valid = false;
  lazy = true;
  window1 = 0;
  window2 = 0;
  window3 = 0;
  types = ['Human', 'Digimon', 'Custom Digimon'];
  tabs = ['Human', 'Digimon', 'Custom Digimon', 'Output'];
  //TODO: #1 Get rid of these entirely.
  humans: HumanModel[] = [];
  digimon: DigimonModel[] = [];
  customDigi: CustomDigiModel[] = [];
  data: {
    [key: string]: {
      obj: Model[];
      name: string;
      add: VoidFunction;
      window: number;
    };
  } = {
    Human: {
      obj: this.humans,
      name: 'humans',
      add: this.addHuman,
      window: this.window1,
    },
    Digimon: {
      obj: this.digimon,
      name: 'digimon',
      add: this.addDigimon,
      window: this.window2,
    },
    'Custom Digimon': {
      obj: this.customDigi,
      name: 'customDigi',
      add: this.addCustomDigi,
      window: this.window3,
    },
  };
  tab = null;
  snackbar = false;
  snackbarText = '';
  dialog = {
    show: false,
    model: null,
    index: -1,
  };
  authKey = '';

  addHuman(): void {
    this.humans.push({
      name: null,
      age: null,
      gender: null,
      tamerClass: null,
      subclass: null,
      secondClass: null,
      secondSubclass: null,
      veteran: null,
      appearance: null,
      line: null,
      personality: null,
      history: null,
      id: 'human-' + this.humans.length,
      imageLink: '',
    });
    this.data['Human'].obj = this.humans;
  }

  addDigimon(): void {
    this.digimon.push({
      nickname: null,
      gender: null,
      subclass: null,
      veteran: null,
      mainForm: null,
      starting: null,
      line: null,
      appearance: null,
      defining: null,
      personality: null,
      history: null,
      id: 'digimon-' + this.digimon.length,
      imageLink: '',
      image: false,
    });
    this.data['Digimon'].obj = this.digimon;
  }

  addCustomDigi(): void {
    this.customDigi.push({
      name: null,
      level: null,
      gender: null,
      to: null,
      from: null,
      appearance: null,
      attacks: null,
      abilities: null,
      other: null,
      id: 'custom-' + this.customDigi.length,
      imageLink: '',
    });
    this.data['Custom Digimon'].obj = this.customDigi;
  }

  deleteForm(model: Model[], name: string, index: number): Model[] {
    model = model.filter((obj) => model.indexOf(obj) != index);
    for (let i = 0; i < model.length; i++) {
      const tmp = model[i];
      tmp.id = tmp.id.substring(0, tmp.id.indexOf('-')) + '-' + i;
      model[i] = tmp;
    }
    this.dialog = {
      show: false,
      model: null,
      index: -1,
    };
    this.data[name].obj = model;
    return model;
  }

  copyToClipboard(form: string): void {
    const copy = document.querySelector(form) as HTMLInputElement;
    if (copy == null) {
      return;
    }
    copy.select();
    try {
      const successful = document.execCommand('copy');
      const msg = successful ? 'success' : 'failed';
      console.log(msg);
    } catch (err) {
      console.error('Oops');
    }
    const selection = window.getSelection();
    if (selection == null) {
      return;
    }
    selection.removeAllRanges();
  }

  getOutput(): string {
    let ret = '';
    for (const i of this.humans) {
      ret += '[SIZE=14]Tamer Profile:[/SIZE]\n';
      ret += '\n[SIZE=7][b]General:[/b][/SIZE]\n';
      ret += '\n[b]Name:[/b] ' + i.name;
      ret += '\n[b]Age:[/b] ' + i.age;
      ret += '\n[b]Gender:[/b] ' + i.gender;
      ret += '\n[b]Class:[/b] ' + i.tamerClass;
      ret += '\n[b]Subclass:[/b] ' + i.subclass;
      ret += i.secondClass ? '\n[b]Second Class:[/b] ' + i.secondClass : '';
      ret += i.secondClass && i.secondSubclass ? '\n[b]Second Subclass[/b]: ' + i.secondSubclass : '';
      ret += i.veteran ? '\n[b]Veteran:[/b] ' + i.veteran : '';
      ret += '\n\n[SIZE=7][b]About your Tamer:[/b][/SIZE]\n';
      let appearance = '';
      if (i.imageLink) {
        const tmp = '[img]' + i.imageLink + '[/img]';
        appearance = (i.appearance as string).includes(tmp)
          ? (i.appearance as string)
          : (i.appearance as string).replace(i.imageLink, '[img]' + i.imageLink + '[/img]');
      }
      ret += '\n[b]Appearance:[/b] ' + (appearance ? appearance : i.appearance);
      ret += i.line ? '\n[b]Digivolution Line:[/b] ' + i.line : '';
      ret += '\n[b]Personality:[/b] ' + i.personality;
      ret += '\n[b]History:[/b] ' + i.history;
      ret += '\n\n[hr]\n\n';
    }

    for (const i of this.digimon) {
      ret += '[SIZE=14]Digimon Profile:[/SIZE]\n';
      ret += '\n[SIZE=7][b]General:[/b][/SIZE]\n';
      ret += '\n[b]Nickname:[/b] ' + i.nickname;
      ret += '\n[b]Gender:[/b] ' + i.gender;
      ret += '\n[b]Subclass[/b] ' + i.subclass;
      ret += i.veteran ? '\n[b]Veteran:[/b] ' + i.veteran : '';
      ret += '\n[b]Main Form:[/b] ' + i.mainForm;
      ret += '\n[b]Starting Form:[/b] ' + i.starting;
      ret += '\n[b]Digivolution Line:[/b] ' + i.line;
      ret += '\n\n[SIZE=7][b]About your Digimon:[/b][/SIZE]\n';
      let appearance = '';
      if (i.imageLink) {
        const tmp = '[img]' + i.imageLink + '[/img]';
        appearance = (i.appearance as string).includes(tmp)
          ? (i.appearance as string)
          : (i.appearance as string).replace(i.imageLink, '[img]' + i.imageLink + '[/img]');
      }
      ret += i.image ? '\n[b]Appearance:[/b] ' + (appearance ? appearance : i.appearance) : '';
      ret += !i.image ? (i.defining ? '\n[b]Defining Marks:[/b] ' + i.defining : '') : '';
      ret += '\n[b]Personality:[/b] ' + i.personality;
      ret += '\n[b]History:[/b] ' + i.history;
      ret += '\n\n[hr]\n\n';
    }
    return ret
      .trim()
      .replace(/\[hr\](?:\\n\\n)*$/g, '')
      .trim();
  }

  getCustomDigiOutput(): string {
    let ret = '';
    for (const i of this.customDigi) {
      ret += '[b]Name:[/b] ' + i.name;
      ret += '\n[b]Level:[/b] ' + i.level;
      ret += '\n[b]Gender:[/b] ' + i.gender;
      ret += '\n[b]Digivolves to:[/b] ' + i.to;
      ret += '\n[b]Digivolves from:[/b] ' + i.from;
      let appearance = '';
      if (i.imageLink) {
        const tmp = '[img]' + i.imageLink + '[/img]';
        appearance = (i.appearance as string).includes(tmp)
          ? (i.appearance as string)
          : (i.appearance as string).replace(i.imageLink, '[img]' + i.imageLink + '[/img]');
      }
      ret += '\n[b]Appearance:[/b] ' + (appearance ? appearance : i.appearance);
      ret += '\n[b]Attacks:[/b] ' + i.attacks;
      ret += '\n[b]Abilities:[/b] ' + i.abilities;
      ret += '\n[b]Other:[/b] ' + i.other;
      ret += '\n\n[hr]\n\n';
    }
    return ret
      .trim()
      .replace(/\[hr\](?:\\n\\n)*$/g, '')
      .trim();
  }

  isLink(model: Model): string {
    const regex = /https?:\/\/(?:[a-zA-Z\d\-_]+\.)+[a-zA-Z\d]+(?:(?:\/[a-zA-Z\d%_\-/.]+)+\.+)+(?:jpg|jpeg|png|gif)/g;
    if (model == null || model.appearance == null || model.appearance == undefined) return '';
    const ret = regex.test(model.appearance);
    if (ret) {
      return this.getLink(model.appearance);
    } else {
      return '';
    }
  }

  getLink(link: string): string {
    const regex = /https?:\/\/(?:[a-zA-Z\d\-_]+\.)+[a-zA-Z\d]+(?:(?:\/[a-zA-Z\d%_\-/.]+)+\.+)+(?:jpg|jpeg|png|gif)/g;
    const ret = regex.exec(link);
    if (ret) {
      return ret[0];
    } else {
      return '';
    }
  }

  print(text: string): void {
    console.log(text);
  }

  mounted(): void {
    this.$store.dispatch(CLASS_REQUEST);
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
#charapp {
  padding: 1em 5em;
}
</style>
