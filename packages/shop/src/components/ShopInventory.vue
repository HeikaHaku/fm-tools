<template>
  <div />
</template>

<script lang="ts" setup>
import { getStoreUtils, getTransitions, getUtils } from '@fm-tools/core/composables';
import { ADD_TO_CART, AUTH_LOGOUT } from '@fm-tools/core/store/actions';
import axios from 'axios';
import { PropType, Ref, ref, unref, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useStore } from 'vuex';
import { CartItem, Currency, Inventory, Item } from '@fm-tools/core';

const props = defineProps({
  currency: {
    type: Object as PropType<Currency>,
    required: true,
  },
  inventory: {
    type: Object as PropType<Inventory>,
    required: true,
  },
});

const router = useRouter();
const route = useRoute();
const store = useStore();

const { transitionName, transitionMode, transitionEnterActiveClass, beforeEach } = getTransitions();
const { bounded } = getUtils();

const drawer = ref(false);
const itemNav = ref();
const width = ref(0);

const editorOptions = ref({
  readOnly: true,
  modules: {
    toolbar: false,
  },
  theme: 'bubble',
});

const item = ref({} as Item);
const num: Ref<number | string> = ref(1);

const { loading, activeCharacter } = getStoreUtils();

const check = () => (num.value = bounded({ max: unref(item).limit || 999, value: parseInt(unref(num) as string) }));

const getPrice = (num: number, price: number, currency: Currency, veteran: boolean) => {
  const mult = veteran && unref(activeCharacter).veteran ? 0.8 : 1;
  return `${Math.round(price * num * mult)} ${currency}${num > 1 ? ` ( ${Math.round(price * mult)} each )` : ''}`;
};

const addToCart = (item: Item, num: number) => {
  const price = item.veteran && unref(activeCharacter).veteran ? Math.round(item.price * 0.8) : item.price;
  let cItem: CartItem = {
    name: item.name,
    description: item.description,
    price: {
      base: item.price,
      adjusted: [
        {
          quantity: num,
          price,
        },
      ],
      currency: props.currency,
    },
    type: 'Misc',
    limit: item.limit,
    veteran: item.veteran,
    restriction: item?.restriction,
  };

  store.commit(ADD_TO_CART, cItem);
};

const limit = (item: Item, num: number) =>
  (unref(activeCharacter)
    ?.inventory.find((i) => i.name === item.name)
    ?.price.adjusted.reduce((total, current) => total + current.quantity, 0) || 0) +
    num >=
    (item.limit || (item.name === 'Energy Point' ? 9999999999 : 999)) || false;

router.beforeEach(beforeEach);

axios.interceptors.response.use(undefined, (err) => {
  return new Promise(() => {
    if (err.status === 401 && err.config && !err.config.__isRetryRequest) {
      store.dispatch(AUTH_LOGOUT);
      router.push('/login');
    }
    throw err;
  });
});

watch(
  () => [props.inventory, drawer],
  () => (item.value = {} as Item)
);

watch(item, () => (width.value = itemNav.value?.clientWidth || 0));
</script>
