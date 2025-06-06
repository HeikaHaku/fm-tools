<template>
  <div class="w-full h-full absolute top-0 left-0">
    <CustomDigiGallery
      class="pt-0"
      :loading="pending || loading"
      :error="error"
      :total-pages="data?.pagination?.totalPages || 1"
      v-model:page="page"
      v-model:search="search"
      v-model:digimon="digimon"
      @refresh="fetchDigimon"
    >
      <template #cards="{ digimon: customDigimon }">
        <CustomDigiCard
          v-for="custom of customDigimon"
          :key="custom._id"
          :digimon="custom"
          @click="setActive(custom)"
        />
      </template>
      <template #actions><span /></template>
    </CustomDigiGallery>

    <!-- <v-dialog :model-value="dialog">
      <v-card class="w-full max-w-[600px]">
        <v-card-title class="text-2xl font-bold">
          Edit Custom Digimon
        </v-card-title>
        <v-card-text> </v-card-text>
      </v-card>
    </v-dialog> -->
    <ModalCustomDigimon
      v-if="active"
      mode="edit"
      :custom-digimon="active"
      :open="dialog"
      @close="handleClose"
    >
      <template #formExtra="{ digimon: customDigi }">
        <v-text-field
          label="Creator"
          hide-details
          density="compact"
          class="mb-2"
          v-model="customDigi.creator"
        />
      </template>
      <template #activator><span /></template>
    </ModalCustomDigimon>
  </div>
</template>

<script lang="ts" setup>
  const store = useCustomDigimonStore();

  const active = ref<CustomDigimon>();

  const dialog = computed(() => Boolean(active.value));

  const search = ref('');
  const page = ref(1);
  const limit = ref(12);
  const loading = ref(false);

  const digimon = computed(() => data.value?.items);

  const { data, error, pending, refresh } = await store.fetchAll({});

  const fetchDigimon = async () => {
    loading.value = true;

    await store.fetchAll({
      search: search.value.trim(),
      page: page.value,
      limit: limit.value,
    });

    refresh();

    // TODO: Display Loading state in UI
    setTimeout(() => (loading.value = false), 400);
  };

  fetchDigimon();

  watchDebounced(
    search,
    () => {
      page.value = 1; // Reset to first page on search change
      fetchDigimon();
    },
    { debounce: 400 },
  );

  watch(page, async () => await fetchDigimon(), { immediate: true });

  function handleClose() {
    active.value = undefined;
    fetchDigimon();
  }

  function setActive(custom: CustomDigimon) {
    active.value = custom;
    active.value.creator =
      active.value.creator === 'Guest' ? '' : active.value.creator;
    console.log('Active Custom Digimon:', active.value);
  }
</script>
