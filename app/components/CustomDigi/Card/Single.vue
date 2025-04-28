<template>
  <v-card
    height="200"
    width="200"
    class="rounded-xl overflow-hidden text-center justify-center place-self-center cursor-pointer"
  >
    <v-card-title class="flex-grow">
      <v-img :src="form?.image" height="110" cover class="bg-gray-500" />
    </v-card-title>
    <v-card-actions class="text-center text-wrap text-lg py-2">
      <div class="text-wrap overflow-hidden">
        {{ form?.name ?? 'No Form' }}
      </div>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
  defineProps<{
    form: CustomDigimonForm[keyof CustomDigimonForm][number];
  }>();
</script>
