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
    creator: 'Haku',
    forms: runtimeTypes.ArmorLevel.filter((l) => l !== 'Egg').reduce(
      (acc, form) => {
        acc[form] = [
          {
            name: new Types.ObjectId().toString(),
            description: new Types.ObjectId().toString(),
            attacks: [
              { name: 'Attack 1', description: 'Description of Attack 1' },
              { name: 'Attack 2', description: 'Description of Attack 2' },
            ],
            abilities: [
              { name: 'Ability 1', description: 'Description of Ability 1' },
              { name: 'Ability 2', description: 'Description of Ability 2' },
            ],
          },
        ];
        return acc;
      },
      {} as CustomDigimon['forms'],
    ),
  };
</script>
