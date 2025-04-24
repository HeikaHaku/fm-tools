<script lang="ts" setup>
  definePageMeta({
    name: 'Jogress/Xros EP Cost Calculator',
    label: 'EP Calculator',
    icon: 'mdi-calculator',
  });

  const epcalc = useEPCalcStore();

  const useLocalized = ref(true);
  const powerLevels = ref<PowerLevel[]>([]);
  const selected = ref<PowerLevel[]>([]);
  const epCost = ref(0);

  const loading = ref(false);

  const { data, refresh } = await epcalc.fetchAllPowerLevels();
  powerLevels.value = data.value || [];

  onMounted(async () => {
    refresh();
  });

  async function addTier(tier: PowerLevel) {
    selected.value.push(tier);
    await recalculate();
  }

  async function removeEntry(index: number) {
    selected.value.splice(index, 1);
    await recalculate();
  }

  function removeAll() {
    selected.value = [];
    epCost.value = 0;
  }

  const toggleLoading = () => {
    loading.value = true;
    setTimeout(() => {
      loading.value = false;
    }, 400);
  };

  async function recalculate() {
    toggleLoading();

    if (selected.value.length < 2) {
      epCost.value = 0;
      return;
    }

    const { data } = await epcalc.calculate(
      'EPCost',
      selected.value.map((t) => t.value),
    );

    epCost.value = data.value ?? 0;
  }
</script>

<template>
  <v-container
    class="py-10 px-4 d-flex flex-column justify-center max-w-[960px] m-auto left-1/2 top-3/10 -translate-x-1/2 absolute transition-all duration-300 ease-in-out"
  >
    <v-row align="center" justify="center" class="mb-6">
      <v-col cols="auto"> EP Cost Calculator </v-col>
      <v-col cols="auto">
        <v-switch
          label="Use Localized Names?"
          color="primary"
          inset
          hide-details
          v-model="useLocalized"
        />
      </v-col>
    </v-row>

    <v-row class="mb-6" justify="center" align="center" dense>
      <v-col
        v-for="tier in powerLevels"
        :key="tier.name"
        cols="6"
        sm="4"
        md="2"
        class="pa-2"
      >
        <v-btn
          block
          variant="flat"
          color="teal"
          class="rounded-pill text-white font-weight-bold"
          @click="addTier(tier)"
        >
          {{ useLocalized ? tier.localized : tier.name }}
        </v-btn>
      </v-col>
    </v-row>

    <v-divider class="my-6" />

    <div v-if="selected.length" class="mb-4 text-center">
      <p class="text-medium-emphasis mb-3">(Click to remove entries)</p>

      <v-row justify="center" align="center" class="mb-4" dense>
        <v-col v-for="(entry, i) in selected" :key="i" cols="auto" class="ma-1">
          <v-chip
            color="primary-darken-2"
            text-color="white"
            class="px-4 cursor-pointer rounded-lg"
            @click="removeEntry(i)"
          >
            {{ useLocalized ? entry.localized : entry.name }}
          </v-chip>
        </v-col>
      </v-row>

      <template v-if="selected.length >= 2">
        <v-skeleton-loader
          v-if="loading"
          type="text"
          class="text-h6 w-64 left-1/2 -translate-x-1/2 text-center bg-transparent h-8"
        />
        <div v-else class="text-h6 mt-4">EP Cost: {{ epCost }}</div>

        <v-btn color="red-darken-2" class="mt-4 rounded-lg" @click="removeAll">
          Remove All
        </v-btn>
      </template>
    </div>
  </v-container>
</template>

<style lang="scss" scoped></style>
