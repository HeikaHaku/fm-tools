<template>
  <v-card class="rounded-lg shadow-lg p-6 h-full flex! flex-row">
    <div class="basis-1/3 w-1/3 h-full place-content-center">
      <!-- Image -->
      <v-img
        v-if="entry.image"
        :src="entry.image"
        :alt="entry.name"
        class="rounded-md mb-6 shadow-md"
        cover
      />
      <div
        v-else
        class="h-full mb-6 flex justify-center items-center text-center bg-gray-600"
        title="No image available"
      >
        <v-icon class="text-gray-400 w-3/4">mdi-image-off</v-icon>
      </div>
    </div>

    <v-divider vertical class="ml-2" />
    <div class="basis-2/3 w-2/3 h-full flex flex-col">
      <!-- Name -->
      <div class="text-center my-4">
        <h2 class="text-3xl font-bold">{{ entry.name }}</h2>
        <p class="text-md text-gray-400 mt-1">Level: {{ level }}</p>
      </div>

      <v-divider class="mb-4" />

      <!-- Description -->
      <h4 class="text-h4 text-center font-semibold mb-2">Description</h4>
      <div
        class="text-center flex-grow flex flex-col place-content-center mb-5 rounded-lg mx-20!"
      >
        <!-- <p class="text-gray-400 overflow-y-scroll max-h-[300px]">
          {{ entry.description }}
        </p> -->
        <v-textarea
          :model-value="entry.description"
          rows="10"
          readonly
          hide-details
          outlined
          no-resize
        />
      </div>

      <!-- Attacks -->
      <div v-if="entry.attacks.length" class="text-center">
        <h4 class="text-h4 font-semibold mb-2">Attacks</h4>
        <div class="flex flex-wrap justify-center gap-8">
          <v-card
            v-for="(attack, index) in entry.attacks"
            :key="`attack-${index}`"
            color="grey-darken-3"
            class="p-4 rounded-lg shadow-md w-64 hover:shadow-xl hover:scale-105 transition! duration-200 ease-in-out cursor-pointer"
          >
            <div class="font-bold text-lg mt-2">{{ attack.name }}</div>
            <div class="text-sm text-gray-400 my-2">
              {{ attack.description }}
            </div>
          </v-card>
        </div>
      </div>

      <!-- Abilities -->

      <div v-if="entry.abilities.length" class="text-center">
        <h4 class="text-h4 font-semibold mb-2 mt-4">Abilities</h4>
        <div class="flex flex-wrap justify-center gap-8">
          <v-card
            v-for="(ability, index) in entry.abilities"
            :key="`attack-${index}`"
            color="grey-darken-3"
            class="p-4 rounded-lg shadow-md w-64 hover:shadow-xl hover:scale-105 transition! duration-200 ease-in-out cursor-pointer"
          >
            <div class="font-bold text-lg mt-2">{{ ability.name }}</div>
            <div class="text-sm text-gray-400 my-2">
              {{ ability.description }}
            </div>
          </v-card>
        </div>
      </div>

      <!-- Other Info -->
      <div v-if="entry.other" class="mt-4">
        <h3 class="text-lg font-semibold mb-2">Other Information</h3>
        <p class="text-gray-300">{{ entry.other }}</p>
      </div>

      <v-divider class="mt-6" />

      <!-- Footer -->
      <div
        v-if="creator"
        class="text-sm font-medium text-gray-400 text-center my-3"
      >
        Created by {{ creator }}
      </div>
    </div>
  </v-card>
</template>

<script lang="ts" setup>
  defineProps<{
    creator?: string;
    level: SelectableLevel;
    entry: CustomDigimonSingleForm;
  }>();
</script>
