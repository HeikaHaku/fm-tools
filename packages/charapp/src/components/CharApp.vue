<template>
  <div class="charapp">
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

const store = useStore();

const Humans: ModelList<HumanModel> = { list: [] as HumanModel[], component: HumanForm };
const Digimon: ModelList<DigimonModel> = { list: [] as DigimonModel[], component: DigimonForm };
const Custom: ModelList<CustomDigiModel> = { list: [] as CustomDigiModel[], component: CustomDigiForm };
const models = [Humans, Digimon, Custom];

const addHuman = () => Humans.list.push({ id: 'human-' + Humans.list.length } as HumanModel);
const addDigimon = () => Digimon.list.push({ id: 'digimon-' + Digimon.list.length } as DigimonModel);
const addCustom = () => Custom.list.push({ id: 'custom-' + Custom.list.length } as CustomDigiModel);

const delForm = <T extends Model>(model: ModelList<T>, index: number) => {
  model.list = model.list.filter((_, i) => i !== index);
  model.list.forEach((m, i) => m.id.replace(/[-]\d+$/, `-${i}`));
  //dialog
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
#charapp {
  padding: 1em 5em;
}
</style>
