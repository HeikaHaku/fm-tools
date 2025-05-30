<template>
  <v-card
    height="200"
    width="200"
    class="rounded-xl overflow-hidden text-center justify-center place-self-center cursor-pointer"
  >
    <v-card-title class="flex-grow">
      <v-img
        v-if="form.image"
        :src="form.image"
        height="110"
        cover
        class="bg-gray-500"
      />
      <div
        v-else
        class="bg-gray-500 h-28 w-full place-items-center place-content-center"
      >
        <v-icon>mdi-image-off</v-icon>
      </div>
    </v-card-title>
    <v-card-actions class="text-center text-wrap text-lg py-2 justify-center">
      <div class="text-wrap overflow-hidden text-center select-none">
        {{ (form?.name || fallback) ?? 'No Form' }}
      </div>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
  defineProps<{
    form: CustomDigimonSingleForm;
    fallback?: string;
  }>();
</script>
