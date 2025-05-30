<template>
  <v-dialog class="max-w-[1200px]">
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        color="primary"
        prepend-icon="mdi-shopping"
        rounded="1"
        variant="plain"
      >
        Open Shop
      </v-btn>
    </template>

    <FormShop />
  </v-dialog>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped></style>
