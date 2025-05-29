<template>
  <v-tooltip location="top" :open-on-hover="disabled" :open-on-focus="disabled">
    <template #activator="{ props: tooltipProps }">
      <span v-bind="tooltipProps" :tabindex="disabled ? 0 : -1">
        <v-btn
          color="primary"
          :disabled="disabled"
          :loading="Boolean(quantity) && !addReady"
          @click="addToCart"
        >
          Add to Cart
        </v-btn>
      </span>
    </template>
    <template v-if="!canAddToCart">
      <span>
        You already have the maximum amount of this item in your cart.
      </span>
    </template>
    <template v-else-if="quantity === null || quantity === 0">
      <span> Please select a quantity to add to your cart. </span>
    </template>
    <template v-else-if="!addReady">
      <span> You can only buy up to {{ item.limit }} of this item. </span>
    </template>
  </v-tooltip>
</template>

<script lang="ts" setup>
  const props = defineProps<{
    item: Item;
    quantity: number | null;
    shop: string;
    currency: Currency;
    selectedCharacter?: Character | null;
  }>();

  const { loggedIn } = useUserSession();

  const userStore = useUserStore();

  const addReady = computed(() =>
    Boolean(
      props.quantity &&
        props.quantity > 0 &&
        props.item &&
        (!props.item.limit || props.quantity <= props.item.limit),
    ),
  );

  const canAddToCart = computed(() => {
    if (!props.item) return false;
    return (
      (userStore.cart.buy.prices[`${props.shop}//${props.item.name}`]?.limit ||
        0) < (props.item.limit || Infinity)
    );
  });

  const addToCart = () => {
    if (!props.item || !props.quantity) return;

    const item: CartItem = {
      name: props.item.name,
      quantity: props.quantity,
      shop: props.shop,
      ...(loggedIn && props.selectedCharacter
        ? { character: props.selectedCharacter._id }
        : {}),
    };

    const price = {
      price: props.item.price,
      currency: props.currency || 'Bits',
      limit: props.item.limit,
      quantity: props.quantity,
    };

    userStore.addToCart(item, price, 'buy');
  };

  const disabled = computed(() => {
    console.log('disabled', {
      item: !props.item,
      quantity: !props.quantity,
      limit: !props.item?.limit,
      addReady: !addReady.value,
      canAddToCart: !canAddToCart.value,
    });
    return (
      !props.item ||
      !props.quantity ||
      (props.item.limit && props.quantity > props.item.limit) ||
      !addReady.value ||
      !canAddToCart.value
    );
  });
</script>
