<template>
  <div class="flex flex-col items-center align-center h-full">
    <!-- Carousel for current form information -->
    <v-carousel
      hide-delimiters
      :show-arrows="false"
      class="rounded-lg overflow-hidden mb-4 w-full max-w-7xl flex-grow bg-blue-950"
      v-model="index"
    >
      <v-carousel-item v-for="(form, i) in forms" :key="i">
        <!-- Placeholder until I implement CustomDigiCardFull -->
        {{ i }} {{ form }}
        <CustomDigiCardFull />
      </v-carousel-item>
    </v-carousel>

    <!-- Slide group of selector cards -->
    <v-slide-group
      class="w-full max-w-7xl"
      show-arrows
      center-active
      mandatory="force"
    >
      <v-slide-group-item
        v-slot="{ isSelected, toggle }"
        v-for="(form, i) in forms"
        :key="i"
      >
        <CustomDigiCardSingle
          :form="form.entry"
          outlined
          :color="isSelected ? 'blue-darken-4' : 'undefined'"
          class="scale-85"
          @click="((index = i), toggle())"
        />
      </v-slide-group-item>
    </v-slide-group>
  </div>
</template>

<script lang="ts" setup>
  const props = defineProps<{ digimon: CustomDigimon }>();

  const forms = computed(() =>
    Object.entries(props.digimon.forms).flatMap(([level, entries]) =>
      entries.filter(Boolean).map((entry) => ({ level, entry })),
    ),
  );

  const index = ref(0);
</script>
