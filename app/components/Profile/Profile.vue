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
        <v-tabs-window class="h-full" v-model="active">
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
    pending: _pending,
    error: _error,
  } = await (isMe.value ? store.fetchMe() : store.fetchOne(id));

  if (!user.value) {
    router.replace('/');
  }

  watch(active, (val) => router.replace({ query: { tab: val } }));
</script>

<script lang="ts">
  // <template>
  //   <v-container class="py-4">
  //     <v-tabs v-model="tab" class="mb-4">
  //       <v-tab>Overview</v-tab>
  //       <v-tab>Characters</v-tab>
  //       <v-tab>Custom Digimon</v-tab>
  //     </v-tabs>

  //     <v-window v-model="tab" class="mt-2">
  //       <!-- Overview Tab -->
  //       <v-window-item>
  //         <v-card class="p-4 mb-4">
  //           <h2 class="text-xl font-semibold mb-2">User Info</h2>
  //           <div class="space-y-2">
  //             <div><strong>Username:</strong> {{ /* user.name */ '' }}</div>
  //             <div><strong>Role:</strong> {{ /* user.role */ '' }}</div>
  //             <div><strong>Joined:</strong> {{ /* format date */ '' }}</div>
  //             <!-- Private -->
  //             <div class="mt-4">
  //               <div><strong>Email:</strong> {{ /* user.email */ '' }}</div>
  //               <v-btn size="small" class="mt-2" variant="outlined">
  //                 Change Email
  //               </v-btn>
  //             </div>
  //           </div>
  //         </v-card>

  //         <v-card class="p-4">
  //           <h2 class="text-xl font-semibold mb-2">Currencies</h2>
  //           <div class="space-y-1">
  //             <div><strong>Bits:</strong> {{ /* user.currencies.bits */ '' }}</div>
  //             <div><strong>Digitokens:</strong> {{ /* user.currencies.digitokens */ '' }}</div>
  //           </div>
  //         </v-card>

  //         <!-- Private -->
  //         <div class="mt-6">
  //           <v-btn color="error" variant="text">
  //             Delete Account
  //           </v-btn>
  //         </div>
  //       </v-window-item>

  //       <!-- Characters Tab -->
  //       <v-window-item>
  //         <!-- Loop over user.characters -->
  //         <div class="space-y-4">
  //           <v-card
  //             class="p-4"
  //             v-for="/* each character */"
  //             :key="/* character._id */"
  //           >
  //             <div class="flex justify-between items-start">
  //               <div>
  //                 <h3 class="text-lg font-semibold">{{ /* character.name */ '' }}</h3>
  //                 <div class="text-sm text-muted">
  //                   <!-- Display character gender, classes, veteran status, etc. -->
  //                 </div>
  //               </div>

  //               <!-- Private -->
  //               <div class="flex gap-2">
  //                 <v-btn size="small" variant="outlined">Edit</v-btn>
  //               </div>
  //             </div>

  //             <div class="mt-4">
  //               <strong>EP:</strong> {{ /* character.ep */ '' }}
  //             </div>

  //             <div class="mt-4">
  //               <h4 class="font-semibold mb-2">Inventory</h4>
  //               <!-- Loop over character.inventory -->
  //               <ul class="list-disc pl-5 space-y-1">
  //                 <li>
  //                   {{ /* item.name */ '' }} —
  //                   {{ /* item.price.adjusted?.[0]?.price */ '' }}
  //                   {{ /* item.price.currency */ '' }}
  //                   <!-- Private -->
  //                   <v-btn size="x-small" variant="text" class="ml-2">
  //                     Sell
  //                   </v-btn>
  //                 </li>
  //               </ul>
  //             </div>

  //             <div class="mt-4">
  //               <h4 class="font-semibold mb-2">Partners</h4>
  //               <!-- Loop over character.partners -->
  //               <ul class="list-disc pl-5 space-y-1">
  //                 <li>
  //                   {{ /* partner.name */ '' }} —
  //                   {{ /* partner.type */ '' }}
  //                 </li>
  //               </ul>
  //             </div>
  //           </v-card>
  //         </div>
  //       </v-window-item>

  //       <!-- Custom Digimon Tab -->
  //       <v-window-item>
  //         <CustomDigimonGallery />
  //       </v-window-item>
  //     </v-window>
  //   </v-container>
  // </template>
</script>
