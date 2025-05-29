<template>
  <div
    class="w-80 h-48 perspective-[1000px] group cursor-pointer select-none flex-shrink-0 rounded-lg"
  >
    <div
      class="relative w-full h-full transition duration-700 transform-3d group-hover:rotate-y-180 shadow-md rounded-lg shadow-gray-600 border-1 border-gray-800 text-white"
      :class="{
        'outline-3 outline-blue-600': selected,
      }"
    >
      <!-- Shiny effect, should play on back & front  -->
      <div
        v-for="i in 2"
        :key="i"
        class="absolute top-0 left-0 w-full h-full pointer-events-none z-20 overflow-x-hidden rounded-lg"
        :class="{ '-translate-z-0.5': i === 2 }"
      >
        <div
          class="absolute w-1/2 h-full bg-white/40 transform blur-lg rounded-lg"
          :class="i === 1 ? 'animate-slide' : 'animate-slide-reverse'"
        />
      </div>

      <!-- Front -->
      <div
        class="absolute w-full h-full rounded-lg overflow-hidden backface-hidden flex flex-row p-2 text-sm"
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
            EP: {{ formatter(character.ep) }}
          </p>
        </div>

        <!-- ID Badges, if any -->
        <div
          v-if="cardBadges.length"
          class="absolute bottom-2 right-2 flex gap-1"
        >
          <v-icon v-for="badge in cardBadges" :key="badge">
            {{ badge }}
          </v-icon>
        </div>
      </div>

      <!-- Back -->
      <div
        class="absolute w-full h-full rounded-lg overflow-hidden backface-hidden rotate-y-180 flex flex-col justify-center px-6 p-2 text-sm -translate-z-0.5"
        :style="{
          background: cardColor.back?.subclass
            ? `linear-gradient(135deg, ${cardColor.back.color} 0%, ${cardColor.back.color} 40%, ${cardColor.back.subclass} 60%, ${cardColor.back.subclass} 50%)`
            : cardColor.back?.color || cardColor.front.color,
        }"
      >
        <!-- Content -->
        <div v-if="evolutionLine" class="text-xs mb-2">
          <strong>Line: </strong>
          <span class="text-wrap">
            {{ evolutionLine }}
          </span>
          <!-- Forms -->
        </div>

        <!-- Partners -->
        <div v-if="isMainCharacter(character)" class="text-xs mb-2">
          <strong>Partners: </strong>
          <span>
            {{
              character.partners.length
                ? character.partners
                    .map(
                      (p) =>
                        `${p.name.first}${p.name.last ? ` ${p.name.last}` : ''}`,
                    )
                    .join(', ')
                : 'None'
            }}
          </span>
        </div>

        <!-- Classes -->
        <div class="text-xs">
          <strong>Class: </strong>
          <span>
            {{
              character.classes
                .map((cls) => (cls?.subclass ? cls?.subclass : cls!.class))
                .join(', ')
            }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { isAvatar, isHuman, isMainCharacter } from '~~/shared/type-guards';

  const props = defineProps<{
    isMe: boolean;
    character: Character | Partner;
    selected: boolean;
  }>();

  const formatter = new Intl.NumberFormat().format;

  const cardColors: {
    [cls: string]: {
      color: string;
      textColor: string;
      subclasses?: { [subclass: string]: string };
    };
  } = {
    Tamer: {
      color: '#1976d2', // Blue
      textColor: '#ffffff',
      subclasses: {
        'Crest Tamer': '#4dabf5', // Light Blue
        'Armor Tamer': '#00acc1', // Teal
        'Power Tamer': '#7c4dff', // Purple
        'Soul Tamer': '#c2185b', // Pinkish Red
        'Hacker Tamer': '#ff8f00', // Amber
      },
    },
    Hunter: {
      color: '#6d4c41', // Brown
      textColor: '#ffffff',
      subclasses: {
        Medium: '#8d6e63', // Light Brown
        'Bio-Warrior': '#455a64', // Blue Grey
        'Soul Artist': '#5e35b1', // Deep Purple
        Materializer: '#009688', // Teal
      },
    },
    Summoner: {
      color: '#2e7d32', // Green
      textColor: '#ffffff',
      subclasses: {
        'Xros Summoner': '#43a047', // Light Green
        Generalist: '#81c784', // Pale Green
      },
    },
    'Partner Digimon': {
      color: '#780606', // Blood Red
      textColor: '#ffffff',
    },
    'Lone Digimon': {
      color: '#8e24aa', // Purple
      textColor: '#ffffff',
    },
    'Pack Leader': {
      color: '#f4511e', // Strong Orange
      textColor: '#ffffff',
    },
  };

  const cardColor = computed(() => {
    const [front, back] = props.character.classes.map((cls) => ({
      color: cardColors[cls!.class]!.color,
      textColor: cardColors[cls!.class]!.textColor,
      ...(cls?.subclass
        ? { subclass: cardColors[cls!.class]!.subclasses?.[cls?.subclass] }
        : {}),
    }));

    return { front: front!, back };
  });

  const appearanceImage = computed(() =>
    isAvatar(props.character.appearance)
      ? props.character.appearance
      : undefined,
  );

  const evolutionLine = computed(() => {
    return (
      props.character.line &&
      Object.entries(props.character.line).reduce((ln, [level, forms]) => {
        if (!forms.length) return ln;
        const sep = level === 'Armor' ? '//' : '→';
        const list = forms.length > 1 ? `[${forms.join(', ')}]` : forms[0];
        return `${ln} ${ln ? sep : ''} ${list}`.trim();
      }, '')
    );
  });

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

<style lang="scss" scoped>
  @keyframes slide {
    0% {
      transform: translateX(300%) skewX(-45deg);
    }
    25% {
      transform: translateX(-200%) skewX(-45deg);
    }
    100% {
      transform: translateX(-200%) skewX(-45deg);
    }
  }

  @keyframes slide-reverse {
    0% {
      transform: translateX(-200%) skewX(45deg);
    }
    25% {
      transform: translateX(300%) skewX(45deg);
    }
    100% {
      transform: translateX(300%) skewX(45deg);
    }
  }

  .animate-slide {
    // TODO:
    animation: slide 4s ease infinite;
  }

  .animate-slide-reverse {
    animation: slide-reverse 4s ease infinite;
  }

  .group * {
    text-shadow:
      -1px -1px 2px rgba(0, 0, 0, 0.6),
      1px -1px 2px rgba(0, 0, 0, 0.6),
      -1px 1px 2px rgba(0, 0, 0, 0.6),
      1px 1px 2px rgba(0, 0, 0, 0.6);
    color: white;
  }
</style>
