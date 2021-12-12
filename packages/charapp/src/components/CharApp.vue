<template>
  <div class="charapp">
    <v-form ref="form" lazy-validation v-model="valid">
      <v-tabs class="elevation-2" dark grow v-model="tab">
        <v-tab v-for="i in tabs" :key="i" :href="`#tab-${i}`" @click="snackbar = false">
          {{ i }}
        </v-tab>
        <v-tab v-if="Object.values(models).reduce((a, b) => a + b.list.length, 0) > 0" href="#tab-Output"> Output </v-tab>

        <v-tab v-for="i in tabs.concat(['Output'])" :key="i" :value="`tab-${i}`">
          <v-card v-if="i !== 'Output'" flat tile>
            <v-btn block color="secondary" @click="models[i].add()"> Add {{ i }} </v-btn>
            <v-row align="center">
              <v-item-group class="shrink ml-6" mandatory tag="v-flex" v-model="models[i].window">
                <v-item v-slot="{ active, toggle }" v-for="n in models[i].list" :key="n.id">
                  <div>
                    <v-btn :input-value="active" icon @click="toggle">
                      <v-icon icon="mdi-record" />
                    </v-btn>
                  </div>
                </v-item>
              </v-item-group>
              <v-col>
                <v-window class="elevation-1" vertical v-model="models[i].window">
                  <v-window-item v-for="n in models[i].list" :key="n.id">
                    <v-card flat>
                      <v-card-text>
                        <v-row class="mb-4" align="start" justify="start">
                          <v-col :cols="tab === `tab-${i}` && models[i].window === models[i].list.indexOf(n) && n.imageLink ? 9 : 12">
                            <keep-alive>
                              <component :is="models[i].component" :model="n" @image-link="n.imageLink = isLink(n)" />
                            </keep-alive>
                          </v-col>

                          <v-col v-if="tab === `tab-${i}` && models[i].window === models[i].list.indexOf(n) && n.imageLink">
                            <v-img :src="n.imageLink" aspect-ratio="1" width="200px" />
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>

                    <v-btn block color="red" @click="dialog = { show: true, model: models[i], index: models[i].list.indexOf(n) }">Delete</v-btn>
                  </v-window-item>
                </v-window>
              </v-col>
            </v-row>
          </v-card>
          <v-card v-else flat tile>
            <v-btn
              v-if="
                Object.keys(models)
                  .filter((k) => k !== 'Custom')
                  .reduce((a, b) => a + models[b].list.length, 0) > 0
              "
              block
              @click="
                copyToClipboard(getOutput());
                snackbarText = 'Copied to clipboard';
                snackbar = true;
              "
            >
              <v-icon left icon="mdi-content-copy" />
              Copy to clipboard
            </v-btn>
          </v-card>
        </v-tab>
      </v-tabs>
    </v-form>

    <v-dialog width="400" v-model="dialog.show">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title> Delete Profile </v-card-title>
        <v-card-text> Are you sure you want to delete this profile? This cannot be undone. </v-card-text>
        <v-divider />
        <v-card-actions>
          <v-spacer />
          <v-btn
            color="red"
            text
            @click="
              dialog.model ? delForm(dialog.model, dialog.index) : '';
              dialog.show = false;
            "
          >
            Delete
          </v-btn>
          <v-btn text @click="dialog.show = false"> Cancel </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!--<component :is="HumanForm" :model="{ name: 'Test' }" />-->
    <!--<component :is="model.component" :model="model.list[index]" />-->
  </div>
</template>

<script lang="ts" setup>
import { useStore } from 'vuex';
import HumanForm from './HumanForm.vue';
import DigimonForm from './DigimonForm.vue';
import CustomDigiForm from './CustomDigiForm.vue';
import { getTemplate, HumanFactory, DigimonFactory, CustomFactory } from '@fm-tools/core/models';
import { ModelList, HumanModel, DigimonModel, CustomDigiModel, Model } from '@fm-tools/core';
import { getUtils } from '@fm-tools/core/composables';
import { Ref, ref } from 'vue';

const store = useStore();

const Humans: ModelList<HumanModel> = {
  list: [] as HumanModel[],
  component: HumanForm,
  add: () => Humans.list.push({ id: 'human-' + Humans.list.length } as HumanModel),
  window: 0,
};
const Digimon: ModelList<DigimonModel> = {
  list: [] as DigimonModel[],
  component: DigimonForm,
  add: () => Digimon.list.push({ id: 'digimon-' + Digimon.list.length } as DigimonModel),
  window: 0,
};
const Custom: ModelList<CustomDigiModel> = {
  list: [] as CustomDigiModel[],
  component: CustomDigiForm,
  add: () => Custom.list.push({ id: 'custom-' + Custom.list.length } as CustomDigiModel),
  window: 0,
};
const models: { [key: string]: ModelList<Model> } = { Humans, Digimon, Custom };

const delForm = <T extends Model>(model: ModelList<T>, index: number) => {
  model.list = model.list.filter((_, i) => i !== index);
  model.list.forEach((m, i) => m.id.replace(/[-]\d+$/, `-${i}`));
  //dialog
};

const tabs = ['Humans', 'Digimon', 'Custom'];
const tab = ref();

const valid = ref(false);
const snackbar = ref(false);
const snackbarText = ref('');

const dialog: Ref<{ show: boolean; model?: ModelList<Model>; index: number }> = ref({
  show: false,
  index: -1,
});

const { isLink, copyToClipboard } = getUtils();
const getOutput = () => {
  return Object.keys(models).reduce((a, b) => {
    if (b === 'Custom') return a;
    return (a + '\n' + models[b].list.map((m) => getTemplate(m)).join('\n')).trim();
  }, '');
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
#charapp {
  padding: 1em 5em;
}
</style>
