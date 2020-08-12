<template>
  <div class="admin">
    <v-navigation-drawer v-model="drawer" absolute clipped>
      <v-list dense>
        <v-list-item link v-for="(i, index) in nav" :key="index" :to="i.link ? '/admin' + i.link : i.link">
          <v-list-item-action>
            <v-icon>{{ i.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>{{ i.text }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%;">
      <Loading v-if="loading" />
      <router-view style="height: 100%;"></router-view>
    </v-main>
  </div>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { ADMIN_NAV, ROLE } from '@/models/nav';

@Component
export default class Admin extends Vue {
  drawer = null;

  get nav(): { icon: string; text: string; link?: string; auth?: number | undefined }[] {
    return ADMIN_NAV.filter((a) => {
      return a.auth ? this.auth(a) : true;
    });
  }

  get loading(): boolean {
    return this.$store.getters.authStatus === 'loading' && !this.$store.getters.isAuthenticated;
  }

  auth(link: { icon: string; text: string; link?: string; title?: string; auth?: number | undefined }): boolean {
    if (!link.auth) return true;
    if (!this.$store.getters.isAuthenticated) return false;
    let role = this.$store.getters.getProfile.role;
    if (!role) return false;
    role = ROLE[role];
    return role >= link.auth;
  }
}
</script>

<style lang="scss" scoped></style>
