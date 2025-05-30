<template>
  <div
    class="w-full h-full rounded-lg overflow-hidden flex flex-row p-2 text-sm"
    :style="{
      background: cardColor.front.subclass
        ? `linear-gradient(135deg, ${cardColor.front.color} 0%, ${cardColor.front.color} 40%, ${cardColor.front.subclass} 60%, ${cardColor.front.subclass} 100%)`
        : cardColor.front.color,
    }"
  >
    <!-- Content -->
    <div
      class="w-1/3 h-full flex items-center justify-center opacity-75 backdrop-blur-sm"
    >
      <v-img
        v-if="appearanceImage"
        :src="appearanceImage"
        cover
        class="w-full h-full"
      />
      <div
        v-else
        class="w-full h-full bg-gray-400 flex items-center justify-center text-gray-700 italic text-xs"
      >
        No Image
      </div>
    </div>

    <div class="w-2/3 pl-3 flex flex-col justify-center">
      <div class="space-y-1 justify-self-end">
        <p class="font-semibold leading-none">
          {{ character.name.first }}
          <template v-if="character.name.last">
            {{ character.name.last }}
          </template>
        </p>
        <p class="leading-none">
          {{ character.type }}
          ({{ character.gender }})
        </p>
        <p class="leading-none">
          <template v-if="isHuman(character)">
            Age: {{ character.age }}
          </template>
          <template v-else> Main Form: {{ character.mainForm }} </template>
        </p>
      </div>

      <p
        v-if="isMainCharacter(character)"
        class="font-bold text-xs uppercase tracking-wide mt-2"
      >
        EP: {{ format(character.ep) }}
      </p>
    </div>

    <!-- ID Badges, if any -->
    <div v-if="cardBadges.length" class="absolute bottom-2 right-2 flex gap-1">
      <v-icon v-for="badge in cardBadges" :key="badge">
        {{ badge }}
      </v-icon>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { isMainCharacter, isHuman, isAvatar } from '~~/shared/type-guards';

  const props = defineProps<{
    character: Character | Partner;
    cardColor: CardColors;
  }>();

  const format = new Intl.NumberFormat().format;

  const appearanceImage = computed(() =>
    isAvatar(props.character.appearance)
      ? props.character.appearance
      : undefined,
  );

  const cardBadges = computed(() => {
    const badges: string[] = [];
    if (isMainCharacter(props.character)) {
      badges.push('mdi-bag-personal');
      if (props.character.veteran.value) {
        badges.push('mdi-star-shooting');
      }
    }

    // More as necessary

    return badges;
  });
</script>
