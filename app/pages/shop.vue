<template>
  <!-- <ShopForm /> -->
  <ShopGallery v-if="!name || !shop" :shops="shops" />

  <ShopViewer v-else-if="shop" :shop="shop" :category="category" :item="item" />
</template>

<script lang="ts" setup>
  definePageMeta({
    name: "Omni's Shop District",
    label: 'Shop',
    icon: 'mdi-store',
  });

  const shopStore = useShopStore();

  const { data, pending: _pending } = await shopStore.fetchAll();

  const shops = computed(() => {
    return data.value?.items || [];
  });

  const route = useRoute();

  const name = computed(() => route.query.name);

  const categoryName = computed(() => route.query.category);

  const itemName = computed(() => route.query.item);

  const shop = computed(() => {
    return shops.value.find((shop) => shop.name === name.value);
  });

  const category = computed(() => {
    return shop.value?.categories.find(
      (category) => category.name === categoryName.value,
    );
  });

  const item = computed(() => {
    return (
      category.value?.items.find((item) => item.name === itemName.value) ||
      shop.value?.categories
        .flatMap((cat) => cat.items)
        .find((item) => item.name === itemName.value)
    );
  });
</script>

<style lang="scss" scoped></style>
