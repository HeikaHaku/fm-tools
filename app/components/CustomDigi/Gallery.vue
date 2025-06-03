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
      />
    </div>

    <!-- Grid of cards -->
    <div class="flex-grow place-content-center">
      <div class="flex flex-wrap justify-center gap-6 max-w-5xl">
        <template v-if="digimon.length > 0">
          <slot name="cards" :digimon="digimon">
            <CustomDigiCard
              v-for="custom of digimon"
              :key="custom._id"
              :digimon="custom"
              :to="`/custom-digimon/${custom._id}`"
            />
          </slot>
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
      />
    </div>

    <slot name="actions">
      <!-- Create Custom Digimon Button -->
      <div class="fixed bottom-8 right-8 z-50">
        <ModalCustomDigimon @close="emit('refresh')" />
      </div>
    </slot>
  </v-container>
</template>

<script lang="ts" setup>
  import type { FetchError } from 'ofetch';

  const search = defineModel<string>('search', { default: '' });
  const page = defineModel<number>('page', { default: 1 });

  const digimon = defineModel<CustomDigimon[]>('digimon', { default: [] }); //ref<CustomDigimon[]>([]);

  defineProps<{
    totalPages: number;
    loading: boolean;
    error?: FetchError;
  }>();

  // const totalPages = ref(1);
  // const loading = ref(false);
  // const error = ref(
  //   null as Awaited<ReturnType<typeof store.fetchAll>>['error'] | null,
  // );

  const emit = defineEmits<{
    (e: 'refresh'): void;
  }>();
</script>
