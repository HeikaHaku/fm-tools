<template>
  <v-container fluid class="flex justify-center h-full">
    <v-card class="place-self-center">
      <v-tabs variant="tonal" v-model="active">
        <v-tab v-for="tab in tabs" :key="tab.value" :value="tab.value">
          {{ tab.label }}
        </v-tab>
      </v-tabs>

      <v-card-text>
        <v-tabs-window v-model="active">
          <v-tabs-window-item
            v-for="tab in tabs"
            :key="tab.value"
            :value="tab.value"
          >
            <v-data-table
              :headers="headers"
              :items="data"
              :loading="!loaded || pending"
              fixed-header
            >
              <template
                #[`item.role`]="{ item }"
                v-if="['staff', 'user'].includes(active)"
              >
                <v-tooltip location="top">
                  <template #activator="{ props: tooltipProps }">
                    <RoleEmblem
                      :role="(item as UserStat).role"
                      v-bind="
                        (item as UserStat).role !== 'Member' ? tooltipProps : {}
                      "
                    />
                  </template>

                  <span
                    v-if="(item as UserStat).role !== 'Member'"
                    class="flex flex-col gap-0 justify-center"
                  >
                    <span class="text-wrap max-w-md text-center">
                      {{ getRoleDescription((item as UserStat).role) }}
                    </span>
                  </span>
                </v-tooltip>
              </template>

              <template
                #[`item.name`]="{ item }"
                v-if="['staff', 'user'].includes(active)"
              >
                <NuxtLink :to="`/profile/${(item as UserStat).name}`">
                  <div
                    class="grid grid-cols-[auto_1fr] max-h-[3.25rem] h-[3.25rem] align-center gap-2 cursor-pointer hover:bg-gray-500/20 rounded-lg py-[0.75rem] px-4"
                  >
                    <v-img
                      v-if="(item as UserStat).avatar"
                      :height="40"
                      :width="40"
                      :src="(item as UserStat).avatar"
                    />
                    <span class="text-wrap max-w-md">
                      {{ (item as UserStat).name }}
                    </span>
                  </div>
                </NuxtLink>
              </template>

              <template
                #[`item.name`]="{ item }"
                v-else-if="active === 'wealth'"
              >
                <NuxtLink :to="`/profile/${(item as WealthStat).name}`">
                  <span class="text-wrap max-w-md cursor-pointer">
                    {{ (item as WealthStat).name }}
                  </span>
                </NuxtLink>
              </template>
            </v-data-table>
          </v-tabs-window-item>
        </v-tabs-window>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script lang="ts" setup>
  const store = useStatsStore();

  const route = useRoute();
  const router = useRouter();

  const loaded = ref(false);

  const {
    data: users,
    error: _usersError,
    pending: usersPending,
    refresh: refreshUsers,
  } = await store.userList({});

  const {
    data: staff,
    error: _staffError,
    pending: staffPending,
    refresh: refreshStaff,
  } = await store.userList({ staff: true });

  const {
    data: wealthiest,
    error: _wealthiestError,
    pending: wealthiestPending,
    refresh: refreshWealthiest,
  } = await store.wealthiest();

  const {
    data: items,
    error: _itemsError,
    pending: itemsPending,
    refresh: refreshItems,
  } = await store.popularItems();

  const allHeaders = {
    user: [
      { title: 'Username', value: 'name', key: 'name' },
      { title: 'Role', value: 'role', key: 'role' },
      { title: 'Characters', value: 'characterCount', key: 'characterCount' },
    ],
    wealth: [
      { title: 'User', value: 'name', key: 'name' },
      {
        title: 'Currencies',
        align: 'center',
        children: [
          ...runtimeTypes.Currency.map((currency) => ({
            title: currency,
            value: `currencies.${currency}`,
            sortable: true,
            key: `currencies.${currency}`,
          })),
          { title: 'Total', value: 'totalCurrency', key: 'totalCurrency' },
        ],
      },
    ],
    items: [
      { title: 'Item Name', value: 'name' },
      { title: 'Total Owned', value: 'count' },
    ],
  } as const;

  const tabs = [
    { value: 'user', label: 'User List', data: users, pending: usersPending },
    { value: 'staff', label: 'Staff List', data: staff, pending: staffPending },
    {
      value: 'wealth',
      label: 'Wealthiest Users',
      data: wealthiest,
      pending: wealthiestPending,
    },
    {
      value: 'items',
      label: 'Most Popular Items',
      data: items,
      pending: itemsPending,
    },
  ];

  const active = ref(
    tabs.some((tab) => tab.value === route.query.tab)
      ? (route.query.tab as string)
      : 'user',
  );

  const data = computed(
    () =>
      tabs.find((tab) => tab.value === active.value)?.data.value?.items || [],
  );

  const pending = computed(
    () =>
      tabs.find((tab) => tab.value === active.value)?.pending.value || false,
  );

  const headers = computed(() =>
    active.value === 'staff'
      ? allHeaders['user'].filter((h) => h.title !== 'Characters')
      : allHeaders[active.value as keyof typeof allHeaders] || [],
  );

  async function triggerActive() {
    if (!loaded.value) loaded.value = true;
    switch (active.value) {
      case 'user':
        await refreshUsers();
        break;
      case 'staff':
        await refreshStaff();
        break;
      case 'wealth':
        await refreshWealthiest();
        break;
      case 'items':
        await refreshItems();
        break;
    }
  }

  watch(active, async () => {
    await triggerActive();
    router.replace({ query: { tab: active.value } });
  });

  onMounted(async () => {
    await triggerActive();

    if (!tabs.some((tab) => tab.value === route.query.tab))
      router.replace({ query: { tab: undefined } });
  });

  function getRoleDescription(role: RoleType) {
    switch (role) {
      case 'Staff':
        return 'Forum staff — includes moderators and admins who use the toolkit, but don’t need access to site data.';
      case 'Admin':
        return 'Toolkit admins — forum staff (mods or admins) who have extra access here to help manage site data. Not necessarily forum admins, and vice versa.';
      case 'Root':
        return 'The root user — usually the one who created the toolkit. Has full access to all features, data, and user permissions.';
      default:
        return '';
    }
  }
</script>
