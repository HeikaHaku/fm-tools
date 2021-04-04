<template>
  <v-menu offset-y left open-on-hover transition="slide-y-transition">
    <template v-slot:activator="{ on, attrs }">
      <v-btn v-bind="attrs" v-on="on" text>
        <v-icon left>mdi-account-circle</v-icon>
        Account
      </v-btn>
    </template>
    <v-list>
      <v-list-item
        v-for="(item, index) in account"
        :key="index"
        :to="item.link"
        @click="item.text === 'Sign Out' ? logout() : item.text === 'Inventory' ? jumpToInventory() : ''"
      >
        <v-list-item-title>
          <v-icon left>{{ item.icon }}</v-icon>
          {{ item.text }}
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script lang="ts">
import { TO_INVENTORY } from '@/store/actions/nav';
import { USER_REQUEST } from '@/store/actions/user';
import { defineComponent } from 'vue';
import { getUtils } from '@/composables/utils';
import { getStoreUtils } from '@/composables/store';
import { useStore } from 'vuex';
import { useRoute, useRouter } from 'vue-router';

export default defineComponent({
  setup() {
    const { account, logout, auth, print } = getUtils();
    const { setCharacter, setEditCharacter, activeCharacter, characters } = getStoreUtils();
    const store = useStore();
    const route = useRoute();
    const router = useRouter();

    const jumpToInventory = () => {
      store.dispatch(USER_REQUEST).then(() => {
        const char = characters.value.find((character: { _id: string }) => character._id === activeCharacter.value._id);
        setCharacter(char);
        setEditCharacter();
        if ((route.name || '').toString() !== 'My Characters') router.push({ name: 'My Characters', params: { _tab: 'tab-Inventory' } });
        else store.commit(TO_INVENTORY, 'tab-Inventory');
      });
    };

    return { account, logout, auth, print, jumpToInventory };
  },
});
</script>

<style lang="scss"></style>
