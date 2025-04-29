<template>
  <form>{{ level }} {{ entry }}</form>
</template>

<script lang="ts" setup>
  defineModel<CustomDigimonSingleForm>('entry', {
    required: true,
  });

  defineProps<{
    level: SelectableLevel;
  }>();
</script>
