<template>
  <CustomDigiCarousel :digimon="digimon" />
</template>

<script lang="ts" setup>
  import { Types } from 'mongoose';

  definePageMeta({
    name: 'Custom Digimon Viewer',
  });

  const route = useRoute();
  const { id } = route.params as { id: string };

  const digimon: CustomDigimon = {
    _id: id,
    custom: true,
    type: 'Digimon',
    forms: runtimeTypes.ArmorLevel.filter((l) => l !== 'Egg').reduce(
      (acc, form) => {
        acc[form] = [
          {
            name: new Types.ObjectId().toString(),
            description: new Types.ObjectId().toString(),
            attacks: [],
            abilities: [],
          },
        ];
        return acc;
      },
      {} as CustomDigimon['forms'],
    ),
  };
</script>
