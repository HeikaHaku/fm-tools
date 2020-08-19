<template>
  <div class="admin">
    <v-navigation-drawer v-model="drawer" absolute clipped>
      <v-list dense>
        <v-list-item
          link
          :disabled="i.text === selected"
          v-for="(i, index) in nav"
          :key="index"
          :to="i.link ? i.link : ''"
          :class="i.text === selected ? 'v-list-item--active primary--text' : ''"
        >
          <v-list-item-action>
            <v-icon>{{ i.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>{{ i.title || i.text }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%;">
      <router-view style="height: 100%;"></router-view>
    </v-main>
  </div>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { PROFILE_NAV } from '@/models/nav';

@Component
export default class Home extends Vue {
  drawer = true;
  get profile(): unknown {
    return this.$store.getters.getProfile;
  }

  get selected(): string | null | undefined {
    return this.$route.name;
  }

  nav = PROFILE_NAV;
}
</script>

<style scoped lang="scss"></style>
