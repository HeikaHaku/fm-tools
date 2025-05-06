<template>
  <v-container class="py-8 flex flex-col items-center min-h-full">
    <!-- Header -->

    <div class="w-full max-w-5xl mb-6 flex flex-row gap-2">
      <v-text-field
        label="Search Custom Digimon"
        prepend-inner-icon="mdi-magnify"
        clearable
        variant="outlined"
        density="comfortable"
        hide-details
        v-model="search"
        @update:model-value="onSearchInput"
      />
    </div>

    <!-- Grid of cards -->
    <div class="flex-grow place-content-center">
      <div class="flex flex-wrap justify-center gap-6 max-w-5xl">
        <template v-if="digimon.length > 0">
          <CustomDigiCard
            v-for="custom of digimon"
            :key="custom._id"
            :digimon="custom"
            :to="`/custom-digimon/${custom._id}`"
          />
        </template>

        <template v-else>
          <v-skeleton-loader
            v-for="(_, index) in 12"
            :key="index"
            type="card"
            class="size-[200px] rounded-lg"
          />
        </template>
      </div>
    </div>

    <!-- Pagination (skeleton, will hook later) -->
    <div class="text-center mt-6 w-full">
      <v-pagination
        :length="totalPages"
        total-visible="7"
        show-first-last-page
        :disabled="loading"
        v-model="page"
        @update:model-value="fetchDigimon"
      />
    </div>

    <!-- Create Custom Digimon Button -->
    <div class="fixed bottom-8 right-8 z-50">
      <ModalCustomDigimon @close="fetchDigimon" />
    </div>
  </v-container>
</template>

<script setup lang="ts">
  // import { Types } from 'mongoose';

  definePageMeta({
    name: 'Custom Digimon Gallery',
    label: 'Custom Digimon',
    icon: 'mdi-view-carousel-outline',
  });

  const store = useCustomDigimonStore();

  const search = ref('');
  const page = ref(1);
  const limit = ref(12);

  const digimon = ref<CustomDigimon[]>([]);
  const totalPages = ref(1);
  const loading = ref(false);
  const error = ref(
    null as Awaited<ReturnType<typeof store.fetchAll>>['error'] | null,
  );

  const fetchDigimon = async () => {
    loading.value = true;

    try {
      const { data, error: fetchError } = await store.fetchAll({
        search: search.value.trim(),
        page: page.value,
        limit: limit.value,
      });

      if (data.value) {
        digimon.value = data.value.items;
        totalPages.value = data.value.pagination?.totalPages ?? 1;
      } else {
        digimon.value = [];
        totalPages.value = 1;
      }

      error.value = fetchError.value;
    } catch (err) {
      error.value = err as Error;
    } finally {
      // TODO: Display Loading state in UI
      setTimeout(() => (loading.value = false), 400);
    }
  };

  fetchDigimon();

  const onSearchInput = useDebounceFn(() => {
    page.value = 1;
    fetchDigimon();
  }, 400);

  // const { data: digimon, error: _error, pending: _pending } = await useCustomDigimonStore().fetchAll({
  //   page: page.value,
  //   limit: limit.value,
  //   search: search.value,
  // });

  // Mock data for demonstration purposes

  // const digimon = ref(
  //   Array(10)
  //     .fill(1)
  //     .map((_, index) => ({
  //       _id: String(index),
  //       custom: true,
  //       type: 'Digimon',
  //       forms: runtimeTypes.ArmorLevel.filter((l) => l !== 'Egg').reduce(
  //         (acc, form) => {
  //           acc[form] = [
  //             {
  //               name: new Types.ObjectId().toString(),
  //               description: new Types.ObjectId().toString(),
  //               attacks: [],
  //               abilities: [],
  //             },
  //           ];
  //           return acc;
  //         },
  //         {} as CustomDigimon['forms'],
  //       ),
  //     })) as CustomDigimon[],
  // );

  // // Not needed with actual data, but keeping for mock search
  // const filtered = ref(digimon.value); // ref([] as typeof digimon.value);

  // const onSearchInput = useDebounceFn(() => {
  //   const term = search.value.trim().toLowerCase();

  //   if (!term) {
  //     filtered.value = digimon.value;
  //     return;
  //   }

  //   filtered.value = digimon.value.filter((digi) =>
  //     Object.entries(digi.forms).some(
  //       ([form, entries]) =>
  //         form.toLowerCase().includes(term) ||
  //         (entries &&
  //           entries.some(
  //             (entry) =>
  //               entry.name.toLowerCase().includes(term) ||
  //               entry.description.toLowerCase().includes(term),
  //           )),
  //     ),
  //   );
  // }, 400);
</script>
