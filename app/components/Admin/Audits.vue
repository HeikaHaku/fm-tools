<template>
  <div
    class="grid gap-4 absolute w-full h-full top-0 left-0 pa-4"
    :class="{
      'grid-rows-[auto_1fr_auto]': error,
      'grid-rows-[1fr_auto]': !error,
    }"
  >
    <div v-if="error">
      <v-alert
        v-if="error.statusCode !== 404"
        type="error"
        variant="tonal"
        class="w-full"
      >
        {{ error.data?.message || error.message }}
      </v-alert>
    </div>

    <v-data-table
      :headers="headers"
      :items="audits"
      :loading="loading"
      fixed-header
      hover
      class="h-full overflow-y-scroll"
    >
      <template #[`item.created`]="{ item }">
        <span>
          {{
            DateTime.fromJSDate(item.created!).toLocaleString(
              DateTime.DATETIME_MED,
            )
          }}
        </span>
      </template>
    </v-data-table>

    <div class="flex justify-evenly items-center flex-3">
      <v-btn
        color="primary"
        prepend-icon="mdi-refresh"
        size="large"
        :loading="loading"
        @click="refreshData"
      >
        Refresh Audits
      </v-btn>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { DateTime } from 'luxon';

  const store = useAdminStore();

  // Note: Audit['created'] is set by the database on save,
  // not manually when the audit is triggered, so it is guaranteed to exist.
  const { data, pending, error, refresh } = await store.fetchAudits();

  const loaded = ref(false);

  // The interval from setInterval, for clearing on unmount
  const refreshInterval: Ref<ReturnType<typeof setInterval> | undefined> =
    ref();

  // If it can't fetch the data after two seconds, we assume there's no data to load
  // and we set loaded to true to avoid showing a loading spinner indefinitely.
  // Note that actually finding data faster will short-circuit this and the loading
  // computed property will show as false, even if this is true, though it will
  // still set loaded to true after two seconds.
  function stopLoading() {
    setTimeout(() => {
      loaded.value = true;
    }, 2_000);
  }

  function resetInterval() {
    if (refreshInterval.value) {
      clearInterval(refreshInterval.value);
    }
    refreshInterval.value = setInterval(
      async () => {
        loaded.value = false;
        await refresh();

        stopLoading();
      },
      5 * 60 * 1000,
    ); // Refresh every 5 minutes
  }

  async function refreshData() {
    await refresh();
    resetInterval();
  }

  onMounted(() => {
    stopLoading();

    resetInterval();
  });

  onUnmounted(() => {
    if (refreshInterval.value) {
      clearInterval(refreshInterval.value);
    }
  });

  const loading = computed(
    () =>
      pending.value ||
      ((data.value?.items ?? []).length === 0 && !loaded.value),
  );

  /**
   * .map((audit) => ({
      ...audit,
      // `created` is not set manually, but by the database, so it is guaranteed to exist
      created: DateTime.fromJSDate(audit.created!).toLocaleString(
        DateTime.DATETIME_MED,
      ),
    })),
   */
  const audits = computed(() => data.value?.items ?? []);

  const headers = [
    { title: 'Name', key: 'member', value: 'member' },
    {
      title: 'Action',
      key: 'action',
      value: 'action',
    },
    {
      title: 'Other Information',
      key: 'other',
      value: 'other',
    },
    {
      title: 'Date',
      key: 'created',
      value: 'created',
    },
  ];
</script>

<style lang="scss" scoped>
  :deep(.v-window.audits) {
    .v-window__container {
      height: 100%;
    }
  }
</style>
