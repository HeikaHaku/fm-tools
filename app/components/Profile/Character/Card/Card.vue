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
      <ProfileCharacterCardFront
        :character="character"
        :card-color="cardColor"
        class="absolute backface-hidden"
      />

      <!-- Back -->
      <ProfileCharacterCardBack
        :character="character"
        :card-color="cardColor"
        class="absolute backface-hidden rotate-y-180 -translate-z-0.5"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
  const props = defineProps<{
    isMe: boolean;
    character: Character | Partner;
    selected: boolean;
  }>();

  const { cardColor } = useCardColors(toRef(props, 'character'));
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
