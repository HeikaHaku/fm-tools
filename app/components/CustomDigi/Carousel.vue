<template>
  <div class="flex flex-col items-center align-center h-full">
    <!-- Carousel for current form information -->
    <v-carousel
      hide-delimiters
      :show-arrows="false"
      class="rounded-lg overflow-hidden mb-4 w-full max-w-7xl flex-grow bg-blue-950"
      v-model="index"
    >
      <v-carousel-item v-for="(form, i) in forms" :key="i" class="h-full">
        <slot :form="form">
          <!-- Default: View Mode -->
          <CustomDigiCardFull v-bind="form" />
        </slot>
      </v-carousel-item>
    </v-carousel>

    <!-- Slide group of selector cards -->
    <v-slide-group
      class="w-full max-w-7xl"
      show-arrows
      center-active
      mandatory="force"
      v-model="index"
    >
      <v-slide-group-item
        v-slot="{ isSelected }"
        v-for="(form, i) in forms"
        :key="i"
      >
        <CustomDigiCardSingle
          :form="form.entry"
          :fallback="`${form.level} #${form.index + 1}`"
          outlined
          :color="isSelected ? 'blue-darken-4' : undefined"
          class="scale-85"
          @click="((index = i), emit('selected', form.level, form.index))"
        />
      </v-slide-group-item>
    </v-slide-group>
  </div>
</template>

<script lang="ts" setup>
  const props = defineProps<{ digimon: CustomDigimon }>();
  // const digimon = defineModel<CustomDigimon>('digimon', { required: true });
  defineSlots<{
    default(props: {
      form: {
        creator?: string;
        level: SelectableLevel;
        entry: CustomDigimonSingleForm;
      };
    }): unknown;
  }>();

  const emit = defineEmits<{
    (e: 'selected', level: SelectableLevel, index: number): void;
  }>();

  const _levels = runtimeTypes.SelectableLevel;

  const forms = computed(() =>
    Object.entries(props.digimon.forms)
      .flatMap(([level, entries]) =>
        entries.filter(Boolean).map((entry, index) => ({
          creator: props.digimon.creator,
          level: level as SelectableLevel,
          entry,
          index,
        })),
      )
      .sort((a, b) => _levels.indexOf(a.level) - _levels.indexOf(b.level)),
  );

  watch(forms, () => {
    index.value = 0;
    if (forms.value.length)
      emit('selected', forms.value[0]!.level, forms.value[0]!.index);
  });

  console.log(forms.value);

  const index = ref(0);
</script>

<style lang="scss" scoped>
  :deep(.v-window__container) {
    height: 100%;
  }
</style>
