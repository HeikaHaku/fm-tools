<template>
  <CustomDigiGallery
    :loading="pending || loading"
    :error="error"
    :total-pages="data?.pagination?.totalPages || 1"
    v-model:page="page"
    v-model:search="search"
    v-model:digimon="digimon"
    @refresh="fetchDigimon"
  />
</template>

<script setup lang="ts">
  definePageMeta({
    name: 'Custom Digimon Gallery',
    label: 'Custom Digimon',
    icon: 'mdi-view-carousel-outline',
  });

  const store = useCustomDigimonStore();

  const loading = ref(false);
  const search = ref('');
  const page = ref(1);
  const limit = ref(12);

  const digimon = computed(() => data.value?.items);

  const { data, error, pending, refresh } = await store.fetchAll({});

  const fetchDigimon = async () => {
    if (pending.value || loading.value) return; // Prevent multiple fetches if already loading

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
</script>
