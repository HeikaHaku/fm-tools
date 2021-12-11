<template>
  <div />
</template>

<script lang="ts" setup>
import { getTransitions, getStoreUtils } from '@fm-tools/core/composables';
import { AUTH_LOGOUT, SHOP_REQUEST } from '@fm-tools/core/store/actions';
import axios from 'axios';
import { Inventory, Currency, Shop, Character } from '@fm-tools/core';
import { computed, ref, unref } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import ShopInventory from './ShopInventory.vue';

const store = useStore();
const router = useRouter();

const { transitionName, transitionMode, transitionEnterActiveClass, beforeEach } = getTransitions();

const { activeCharacter, characters, setCharacter } = getStoreUtils();

const inventory = ref([] as Inventory[]);
const currency = ref('' as Currency);
const selectedCharacter = ref({} as Character);

axios.interceptors.response.use(undefined, (err) => {
  return new Promise(() => {
    if (err.status === 401 && err.config && !err.config.__isRetryRequest) {
      store.dispatch(AUTH_LOGOUT);
      router.push('/login');
    }
    throw err;
  });
});

const shops = computed(() => store.getters.sortedShops as Shop[]);

const setChar = () => {
  store.dispatch(SHOP_REQUEST);
  setCharacter(unref(selectedCharacter));
};
</script>
