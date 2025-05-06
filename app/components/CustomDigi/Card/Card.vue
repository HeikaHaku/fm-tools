<template>
  <v-card
    height="200"
    width="200"
    class="rounded-xl overflow-hidden text-center justify-center place-self-center cursor-pointer"
  >
    <v-card-title class="flex-grow">
      <v-slide-x-reverse-transition mode="out-in">
        <v-img
          :key="currentForm?.name"
          :src="currentForm?.image"
          height="110"
          cover
          class="bg-gray-500"
        />
      </v-slide-x-reverse-transition>
    </v-card-title>
    <v-card-actions class="text-center text-wrap text-lg py-2 justify-center">
      <v-slide-x-reverse-transition mode="out-in">
        <div :key="currentForm?.name" class="text-wrap overflow-hidden">
          {{ currentForm?.name ?? 'No Form' }}
        </div>
      </v-slide-x-reverse-transition>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
  const props = defineProps<{ digimon: CustomDigimon }>();

  console.log(props.digimon, props.digimon.forms);

  const forms = computed(() =>
    Object.values(props.digimon.forms).flat().filter(Boolean),
  );

  console.log(forms.value);

  const index = ref(0);

  const currentForm = computed(() => forms.value[index.value]);

  let interval: ReturnType<typeof setInterval> | null = null;

  onMounted(() => {
    if (forms.value.length >= 2)
      interval = setInterval(() => {
        index.value = (index.value + 1) % forms.value.length;
      }, 10_000); // 10 seconds
  });

  onBeforeUnmount(() => {
    if (interval) clearInterval(interval);
  });
</script>
