<template>
  <v-card class="rounded-lg shadow-lg p-6 h-full">
    <div class="h-full flex flex-col">
      <!-- Name -->
      <div class="text-center my-4">
        <h2 class="text-3xl font-bold">{{ entry.name }}</h2>
        <p class="text-md text-gray-400 mt-1">Level: {{ level }}</p>
      </div>

      <!-- Image -->
      <v-img
        v-if="entry.image"
        :src="entry.image"
        :alt="entry.name"
        height="250"
        class="rounded-md mb-6 shadow-md"
        cover
      />
      <div
        v-else
        class="h-[250px] mb-6 flex justify-center items-center text-center bg-gray-600"
        title="No image available"
      >
        <v-icon class="text-gray-400 w-3/4">mdi-image-off</v-icon>
      </div>

      <v-divider class="mb-4" />

      <!-- Description -->
      <div class="text-center flex-grow flex flex-col place-content-end mb-10">
        <h4 class="text-h4 font-semibold mb-2">Description</h4>
        <p class="text-gray-400">{{ entry.description }}</p>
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
            <div class="font-bold text-lg">{{ attack.name }}</div>
            <div class="text-sm text-gray-400 mt-2">
              {{ attack.description }}
            </div>
          </v-card>
        </div>
        <!-- <v-list
          dense
          class="bg-transparent flex flex-wrap justify-center gap-10"
        >
          <v-list-item
            v-for="(attack, index) in entry.attacks"
            :key="`attack-${index}`"
            class="px-0"
          >
            <v-list-item-title class="font-medium">
              {{ attack.name }}
            </v-list-item-title>
            <v-list-item-subtitle class="text-sm text-gray-600">
              {{ attack.description }}
            </v-list-item-subtitle>
          </v-list-item>
        </v-list> -->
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
            <div class="font-bold text-lg">{{ ability.name }}</div>
            <div class="text-sm text-gray-400 mt-2">
              {{ ability.description }}
            </div>
          </v-card>
        </div>
        <!-- <v-list
          dense
          class="bg-transparent flex flex-wrap justify-center gap-10"
        >
          <v-list-item
            v-for="(ability, index) in entry.abilities"
            :key="`ability-${index}`"
            class="px-0"
          >
            <v-list-item-title class="font-medium">
              {{ ability.name }}
            </v-list-item-title>
            <v-list-item-subtitle class="text-sm text-gray-600">
              {{ ability.description }}
            </v-list-item-subtitle>
          </v-list-item>
        </v-list> -->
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
    level: keyof CustomDigimonForm;
    entry: CustomDigimonForm[keyof CustomDigimonForm][number];
  }>();
</script>
