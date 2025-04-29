<template>
  <v-btn
    :color="color"
    class="min-w-12! w-12 h-12! hover:rounded-sm! shadow-lg transition-all! duration-300 group hover:w-64 relative"
    rounded="circle"
    :to="to"
  >
    <v-icon
      class="absolute left-1/2 -translate-x-1/2 group-hover:left-0 transition-all! duration-300"
    >
      {{ icon }}
    </v-icon>
    <span
      class="whitespace-nowrap scale-x-0 transition-scale! group-hover:delay-100 duration-300 group-hover:duration-400 group-hover:scale-100"
    >
      {{ label }}
    </span>
  </v-btn>
</template>

<script lang="ts" setup>
  withDefaults(
    defineProps<{
      icon: string;
      label: string;
      color?: string;
      to?: string;
    }>(),
    {
      color: 'primary',
      to: undefined,
    },
  );
</script>
