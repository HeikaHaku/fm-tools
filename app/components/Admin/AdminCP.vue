<template>
  <v-container class="py-4 h-full">
    <v-card class="w-full h-full px-4 pa-2 flex! flex-col">
      <v-tabs class="mb-4 flex-shrink" fixed-tabs v-model="active">
        <v-tab v-for="tab in tabs" :key="tab.key" rounded="0" :value="tab.key">
          <v-icon class="mr-2">{{ tab.icon }}</v-icon>
          {{ tab.name }}
        </v-tab>
      </v-tabs>

      <v-card-text class="flex-grow">
        <v-tabs-window class="h-full" v-model="active">
          <v-tabs-window-item
            v-for="tab in tabs"
            :key="tab.key"
            :value="tab.key"
            class="h-full relative"
          >
            <component :is="tab.component" class="h-full" />
          </v-tabs-window-item>
        </v-tabs-window>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script lang="ts" setup>
  const route = useRoute();
  const router = useRouter();

  const adminStore = useAdminStore();
  const classStore = useClassStore();
  const configStore = useConfigStore();
  const epcalcStore = useEPCalcStore();
  const digimonStore = useCustomDigimonStore();
  const shopStore = useShopStore();
  const userStore = useUserStore();

  const { refresh: refreshAdmin } = await adminStore.fetchAudits();
  const { refresh: refreshClasses } = await classStore.fetchAll();
  const { refresh: refreshConfig } = await configStore.fetchAll();
  const { refresh: refreshPowerLevels } =
    await epcalcStore.fetchAllPowerLevels();
  const { refresh: refreshFormulas } = await epcalcStore.fetchAllFormulas();
  const { refresh: refreshCustomDigimon } = await digimonStore.fetchAll({});
  const { refresh: refreshShops } = await shopStore.fetchAll();
  const { refresh: refreshUsers } = await userStore.fetchAll();

  const tabs = [
    {
      name: 'Users',
      key: 'users',
      icon: 'mdi-account-multiple',
      component: resolveComponent('AdminUsers'),
      cb: refreshUsers,
    },
    {
      name: 'Custom Digimon',
      key: 'custom-digimon',
      icon: 'mdi-pokeball',
      component: resolveComponent('AdminCustomDigimon'),
      cb: refreshCustomDigimon,
    },
    {
      name: 'Formulas',
      key: 'formulas',
      icon: 'mdi-function-variant',
      component: resolveComponent('AdminFormulas'),
      cb: refreshFormulas,
    },
    {
      name: 'Shops',
      key: 'shops',
      icon: 'mdi-store',
      component: resolveComponent('AdminShops'),
      cb: refreshShops,
    },
    {
      name: 'Classes',
      key: 'classes',
      icon: 'mdi-drama-masks',
      component: resolveComponent('AdminClasses'),
      cb: refreshClasses,
    },
    {
      name: 'Power Levels',
      key: 'power-levels',
      icon: 'mdi-gauge',
      component: resolveComponent('AdminPowerLevels'),
      cb: refreshPowerLevels,
    },
    {
      name: 'Toolkit Config',
      key: 'config',
      icon: 'mdi-cog',
      component: resolveComponent('AdminConfig'),
      cb: refreshConfig,
    },
    {
      name: 'Audits',
      key: 'audits',
      icon: 'mdi-file-document',
      component: resolveComponent('AdminAudits'),
      cb: refreshAdmin,
    },
  ] as const;

  type TabKey = (typeof tabs)[number]['key'];

  const active = ref<TabKey>((route.query?.tab as TabKey) || tabs[0]!.key);

  watch(active, async (val) => {
    router.replace({ query: { tab: val } });
    await tabs.find((tab) => tab.key === val)?.cb();
  });
</script>
