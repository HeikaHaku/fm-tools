<template>
  <v-container class="py-4 h-full">
    <v-card class="w-full h-full px-4 pa-2 flex! flex-col">
      <v-tabs class="mb-4 flex-shrink" v-model="active">
        <v-tab v-for="tab in tabs" :key="tab.key" rounded="0" :value="tab.key">
          <v-icon class="mr-2">{{ tab.icon }}</v-icon>
          {{ tab.name }}
        </v-tab>
      </v-tabs>

      <v-card-text class="flex-grow">
        <v-tabs-window v-if="user" class="h-full" v-model="active">
          <v-tabs-window-item
            v-for="tab in tabs"
            :key="tab.key"
            :value="tab.key"
            class="h-full"
          >
            <component
              :is="tab.component"
              :user="user"
              :is-me="isMe"
              class="h-full"
            />
          </v-tabs-window-item>
        </v-tabs-window>

        <v-progess-circular v-else indeterminate :size="128" />
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script lang="ts" setup>
  const tabs = [
    {
      name: 'Overview',
      key: 'overview',
      icon: 'mdi-home',
      component: resolveComponent('ProfileOverview'),
    },
    {
      name: 'Characters',
      key: 'characters',
      icon: 'mdi-account-multiple',
      component: resolveComponent('ProfileCharacters'),
    },
    {
      name: 'Custom Digimon',
      key: 'custom-digimon',
      icon: 'mdi-view-carousel-outline',
      component: resolveComponent('ProfileCustomDigimon'),
    },
    /*
    {
      name: 'Cards',
      key: 'cards',
      icon: 'mdi-cards-playing-outline',
      component: resolveComponent('ProfileCards'),
    }
    */
  ] as const;

  type TabKey = (typeof tabs)[number]['key'];

  const { user: sessionUser } = useUserSession();

  const route = useRoute();
  const router = useRouter();

  const active = ref<TabKey>((route.query?.tab as TabKey) || tabs[0]!.key);

  const store = useUserStore();

  const { id } = route.params as { id: string };
  const isMe = computed(
    () => id === sessionUser.value?.name || id === sessionUser.value?.id,
  );

  const {
    data: user,
    pending,
    error: _error,
  } = await (isMe.value ? store.fetchMe() : store.fetchOne(id));

  onMounted(() => {
    watch(
      pending,
      (val) => {
        if (!val && !user.value) {
          router.replace({ path: '/' });
        }
      },
      { immediate: true },
    );
  });

  watch(active, (val) => router.replace({ query: { tab: val } }));
</script>
