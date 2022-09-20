<template>
  <!--<v-app :theme="theme">
    <v-btn elevation="2" fab rounded text small class="nav-button" icon @click.stop="drawer = !drawer">
      <transition name="fade" mode="out-in">
        <v-icon v-if="!drawer" icon="mdi-menu" />
        <v-icon v-else icon="mdi-close" />
      </transition>
    </v-btn>
    <v-navigation-drawer app clipped v-model="drawer">
      <v-list class="pt-16">
        <v-list-item v-for="(i, index) in nav" :key="index" link :disabled="!i.link" :to="i.link">
          <v-list-item-icon>
            <v-icon :icon="i.icon" />
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title :title="i.title">{{ i.label || i.name }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>

      <template #append>
        <v-row justify="center" align="center" class="pb-5 px-auto" no-gutters>
          <small>
            <small>
              <small>FM Tools Version {{ store.getters.appVersion }}</small>
            </small>
          </small>
        </v-row>
      </template>
    </v-navigation-drawer>

    <v-app-bar app clipped-left>
      <v-app-bar-title class="nav-title" :class="{ active: drawer }">
        Fragmented Memories Toolkit
        <template v-if="currentTitle">
          &nbsp;—
          <v-slide-x-transition>
            <span> {{ currentTitle }} </span>
          </v-slide-x-transition>
        </template>
      </v-app-bar-title>

      <v-spacer></v-spacer>

      <v-btn v-if="store.getters.isAuthenticated" text><v-icon left icon="mdi-account-plus" />New Character</v-btn>

      <CharacterSelect v-if="store.getters.isAuthenticated && characters !== undefined && characters.length > 0" />

      <AccountNav />
    </v-app-bar>
    <v-main class="fm-main">
      <router-view v-slot="{ Component }">
        <transition :name="transitionName" :mode="transitionMode" :enter-active-class="transitionEnterActiveClass">
          <component :is="Component" />
        </transition>
      </router-view>
    </v-main>
  </v-app>-->
  <div>
    Text
    </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { getTransitions, getUtils, getStoreUtils } from '@fm-tools/core/composables';
import { CharacterSelect, AccountNav } from '@fm-tools/nav';
import { Link } from '@fm-tools/core';
import { CHECK_VERSION } from '@fm-tools/core/store/actions';

const theme = ref('dark' || 'FMDarkTheme');
const drawer = ref(false);
const route = useRoute();
const router = useRouter();
const store = useStore();

const { nav } = getUtils();
const { characters } = getStoreUtils();

const currentTitle = computed(
  () => nav.value.find((u: Link) => u.link === route.path)?.title || nav.value.find((u: Link) => u.link === route.path)?.name || ''
);

const { transitionName, transitionMode, transitionEnterActiveClass, beforeEach } = getTransitions();
router.beforeEach(beforeEach);

onMounted(() => store.dispatch(CHECK_VERSION));
</script>

<style lang="scss">
#app,
html,
body {
  /*background: rgb(var(--v-theme-background));*/
  background: var(--surface-b);
  color: var(--text-color);
  height: 100%;
  width: 100%;
}
</style>

<style lang="scss" scoped>
.nav-button {
  z-index: 4;
  //width: auto;
  position: absolute;
  //top: 1em;
  //left: 0.5em;
  //border-radius: 200em;
  //height: 4em;
  //width: 4em;
  left: 0.5em;
  top: 0.5em;
}

.nav-title {
  //@include transitions();

  &:not(.active) {
    padding-left: 3.6em;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
