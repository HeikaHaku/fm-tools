<template>
  <v-card class="p-4 mb-4">
    <div v-if="error && error.statusCode !== 404" class="h-full">
      <v-alert type="error" class="mb-4">
        Error loading custom digimon: {{ error.data.message }}
      </v-alert>
    </div>

    <div v-else-if="!pending && !items.length">
      <v-alert
        type="info"
        class="place-self-center"
        variant="tonal"
        elevation="2"
      >
        No custom digimon created by this user. (Yet?)
      </v-alert>
    </div>

    <div v-else class="h-full">
      <div class="flex flex-col gap-4 h-full">
        <v-row dense class="flex-grow">
          <v-col
            v-for="(digimon, index) in items || 12"
            :key="index"
            cols="12"
            sm="6"
            md="4"
            lg="3"
            class="justify-center items-center text-center"
          >
            <v-skeleton-loader
              class="h-64 justify-center items-center text-center align-center"
              :loading="pending || !items.length"
              type="card"
            >
              <CustomDigiCard
                :digimon="digimon"
                :to="`/custom-digimon/${digimon._id}`"
                color="primary"
                variant="tonal"
              />
            </v-skeleton-loader>
          </v-col>
        </v-row>

        <v-pagination
          v-if="data?.pagination && data.pagination.totalPages > 1"
          :length="data.pagination.totalPages"
          :total-visible="7"
          v-model="page"
        />
      </div>
    </div>
  </v-card>
</template>

<script lang="ts" setup>
  const props = defineProps<{ user: User; isMe: boolean }>();

  const store = useCustomDigimonStore();

  const page = ref(1);
  const limit = 12;

  const { data, pending, error, refresh } = await store.fetchAll({
    user: props.isMe ? 'me' : props.user.name,
    page: page.value,
    limit,
  });

  refresh();

  const items = computed(() => data.value?.items || []);

  watch(
    page,
    async (newPage) =>
      await store.fetchAll({
        user: props.isMe ? 'me' : props.user.name,
        page: newPage,
        limit,
      }),
  );
</script>
