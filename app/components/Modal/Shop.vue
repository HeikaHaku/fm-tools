<template>
  <v-dialog class="max-w-[1200px]" v-model="open">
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

<script lang="ts" setup>
  const open = ref(false);

  const store = useShopStore();

  watch(open, async (val) => {
    if (val) await store.fetchAll();
  });
</script>

<style lang="scss" scoped></style>
