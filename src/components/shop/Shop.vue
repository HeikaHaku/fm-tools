<template>
  <div class="shop" style="width: 100%; height: 100%">
    <v-navigation-drawer v-model="drawer" clipped absolute v-if="character">
      <perfect-scrollbar>
        <v-list dense>
          <v-list-item
            link
            :disabled="i.inventory.length < 1"
            v-for="(i, index) in shops.filter((shop) => !shop.hidden)"
            :key="index"
            @click="inventory === i.inventory ? (inventory = []) : ((inventory = i.inventory), (currency = i.currency))"
            :class="inventory === i.inventory ? 'v-list-item--active primary--text' : ''"
          >
            <v-list-item-content>
              <v-list-item-title>{{ i.name }}</v-list-item-title>
            </v-list-item-content>
            <v-list-item-action>
              <v-icon dense right>{{ inventory === i.inventory ? 'mdi-chevron-left' : 'mdi-chevron-right' }}</v-icon>
            </v-list-item-action>
          </v-list-item>
        </v-list>
      </perfect-scrollbar>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%; background: #2d2d2d">
      <transition :name="transitionName" :mode="transitionMode" :enter-active-class="transitionEnterActiveClass">
        <ShopInventory :inventory="inventory" :currency="currency" v-if="inventory"></ShopInventory>
      </transition>
    </v-main>

    <v-dialog v-model="dialog.show" width="400">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title> Select Character </v-card-title>
        <v-card-text>
          <v-row align="center" justify="center">
            Please Select a Character to Enter the Shopping District.
            <v-select
              class="px-8 mt-6"
              v-model="selectedCharacter"
              :items="characters"
              :hint="`${selectedCharacter.name.first}${selectedCharacter.name.last ? ' ' + selectedCharacter.name.last : ''}`"
              item-text="name.first"
              placeholder="Select a Character"
              label="Select a Character"
              return-object
            ></v-select>
          </v-row>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" :disabled="!selectedCharacter.name.first" text @click="setCharacter()"> Select </v-btn>
          <v-btn
            text
            @click="
              dialog.show = false;
              $router.push('/');
            "
            >Cancel</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { getTransitions } from '@/composables/transitions';

import axios from 'axios';
import { AUTH_LOGOUT } from '@/store/actions/auth';
import ShopInventory from './ShopInventory.vue';
import { SHOP_REQUEST } from '@/store/actions/shops';
import { getStoreUtils, Shop } from '@/composables/store';

type Inventory = {
  name: string;
  description: string;
  price: number;
  limit: number;
  image: string;
  restriction: string;
};

export default defineComponent({
  components: {
    ShopInventory,
  },
  setup() {
    const store = useStore();
    const router = useRouter();

    const { transitionName, transitionMode, transitionEnterActiveClass, beforeEach } = getTransitions();
    const { activeCharacter, characters, setCharacter } = getStoreUtils();

    const dialog = ref({ show: false });
    const selectedCharacter = ref({ name: { first: '', last: '' } });

    const inventory = ref([] as Inventory[]);
    const currency = ref('');

    onMounted(() => {
      if (!activeCharacter.value) dialog.value.show = true;
      else store.dispatch(SHOP_REQUEST);
    });

    router.beforeEach(beforeEach);

    /*router.beforeEach((to, from, next) => {
      let name: string | null = (to.meta.transitionName as string) || (from.meta.transitionName as string) || transitionName.value;

      if (name === 'slide') {
        const toDepth = to.path.split('/').length;
        const fromDepth = from.path.split('/').length;
        name = toDepth < fromDepth ? 'slide-right' : 'slide-left';
      }

      transitionEnterActiveClass.value = `${name}-enter-active`;

      if (to.meta.transitionName === 'zoom') {
        transitionMode.value = 'in-out';
        transitionEnterActiveClass.value = 'zoom-enter-active';
        // Disable scrolling in the background.
        document.body.style.overflow = 'hidden';
      }

      if (from.meta.transitionName === 'zoom') {
        transitionMode.value = null;
        transitionEnterActiveClass.value = null;
        // Enable scrolling again.
        document.body.style.overflow = '';
      }

      transitionName.value = name;
      next();
    });*/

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

    return {
      drawer: ref(null),
      transitionName,
      transitionMode,
      transitionEnterActiveClass,

      dialog,
      selectedCharacter,
      inventory,
      currency,

      shops,

      character: activeCharacter,
      characters,
      setCharacter: () => {
        store.dispatch(SHOP_REQUEST);
        setCharacter(selectedCharacter.value);
        dialog.value.show = false;
      },
    };
  },
});
</script>

<style lang="scss" scoped></style>
