<template>
  <div class="flex flex-col gap-6 h-150 w-120">
    <div class="h-72 w-120 relative group">
      <div
        class="absolute top-0 left-0 w-full h-full pointer-events-none z-20 overflow-x-hidden rounded-lg"
      >
        <div
          class="absolute w-1/2 h-full bg-white/40 transform blur-lg rounded-lg animate-slide"
        />
      </div>
      <div class="h-48 w-80 relative origin-top-left scale-150">
        <ProfileCharacterCardFront
          :character="character"
          :card-color="cardColor"
          class="h-48 outline-2 shadow-md shadow-gray-500"
        />
      </div>
    </div>
    <div class="h-72 w-120 relative group">
      <div
        class="absolute top-0 left-0 w-full h-full pointer-events-none z-20 overflow-x-hidden rounded-lg"
      >
        <div
          class="absolute w-1/2 h-full bg-white/40 transform blur-lg rounded-lg animate-slide"
        />
      </div>
      <div class="h-48 w-80 relative origin-top-left scale-150">
        <ProfileCharacterCardBack
          :character="character"
          :card-color="cardColor"
          class="h-48 outline-2 shadow-md shadow-gray-500"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  defineProps<{
    character: Human | Digimon;
    cardColor: CardColors;
  }>();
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

  .animate-slide {
    animation: slide 4s ease infinite;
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
