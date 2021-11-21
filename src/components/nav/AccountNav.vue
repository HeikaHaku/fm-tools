<template>
  <v-menu offset-y left open-on-hover transition="slide-y-transition">
    <template v-slot:activator="{ on, attrs }">
      <v-btn v-bind="attrs" v-on="on" text>
        <v-icon left icon="mdi-account-circle" />
        Account
      </v-btn>
    </template>

    <v-list>
      <v-list-item
        v-for="(item, index) in account"
        :key="index"
        :to="item.link"
        @click="item.name === 'Sign Out' ? logout() : item.name === 'Inventory' ? jumpToInventory() : ''"
      >
        <v-list-item-title>
          <v-icon left :icon="item.icon" />
          {{ item.name }}
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script lang="ts" setup>
import { TO_INVENTORY, USER_REQUEST } from '@/store/actions';
import { getUtils, getStoreUtils } from '@h/index';
import { useStore } from 'vuex';
import { useRoute, useRouter } from 'vue-router';
import { Character } from 'fm-tools';

const { account, logout, auth, print } = getUtils();
const { setCharacter, setEditCharacter, activeCharacter, characters } = getStoreUtils();
const store = useStore();
const route = useRoute();
const router = useRouter();

const jumpToInventory = () => {
  store.dispatch(USER_REQUEST).then(() => {
    const char = characters.value.find((character: Character) => character._id === activeCharacter.value._id) || null;
    setCharacter(char);
    setEditCharacter();
    if ((route.name || '').toString() !== 'My Characters') router.push({ name: 'My Characters', params: { _tab: 'tab-Inventory' } });
    else store.commit(TO_INVENTORY, 'tab-Inventory');
  });
};
</script>
