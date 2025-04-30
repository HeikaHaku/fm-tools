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
        <template v-if="filtered.length > 0">
          <CustomDigiCard
            v-for="custom of filtered"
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
        :length="5"
        total-visible="7"
        show-first-last-page
        v-model="page"
      />
    </div>

    <!-- Create Custom Digimon Button -->
    <div class="fixed bottom-8 right-8 z-50">
      <ModalCustomDigimon />
    </div>
  </v-container>
</template>

<script setup lang="ts">
  import { Types } from 'mongoose';

  definePageMeta({
    name: 'Custom Digimon Gallery',
    label: 'Custom Digimon',
    icon: 'mdi-view-carousel-outline',
  });

  const search = ref('');
  const page = ref(1);
  const _limit = ref(12);

  // const { data: digimon, isLoading } = await useCustomDigimonStore().fetchAll({
  //   page: page.value,
  //   limit: limit.value,
  //   search: search.value,
  // });

  // Mock data for demonstration purposes

  const digimon = ref(
    Array(10)
      .fill(1)
      .map((_, index) => ({
        _id: String(index),
        custom: true,
        type: 'Digimon',
        forms: runtimeTypes.ArmorLevel.filter((l) => l !== 'Egg').reduce(
          (acc, form) => {
            acc[form] = [
              {
                name: new Types.ObjectId().toString(),
                description: new Types.ObjectId().toString(),
                attacks: [],
                abilities: [],
              },
            ];
            return acc;
          },
          {} as CustomDigimon['forms'],
        ),
      })) as CustomDigimon[],
  );

  // Not needed with actual data, but keeping for mock search
  const filtered = ref(digimon.value); // ref([] as typeof digimon.value);

  const onSearchInput = useDebounceFn(() => {
    const term = search.value.trim().toLowerCase();

    if (!term) {
      filtered.value = digimon.value;
      return;
    }

    filtered.value = digimon.value.filter((digi) =>
      Object.entries(digi.forms).some(
        ([form, entries]) =>
          form.toLowerCase().includes(term) ||
          (entries &&
            entries.some(
              (entry) =>
                entry.name.toLowerCase().includes(term) ||
                entry.description.toLowerCase().includes(term),
            )),
      ),
    );
  });
</script>
