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
import { Component, Vue } from 'vue-property-decorator';
import { ACCOUNT, ROLE } from '@/models/nav';
import { AUTH_LOGOUT } from '@/store/actions/auth';
import { SET_EDIT_CHARACTER, SET_ACTIVE_CHARACTER } from '@/store/actions/characters';
import { TO_INVENTORY } from '@/store/actions/nav';
import { USER_REQUEST } from '@/store/actions/user';

@Component
export default class AccountNav extends Vue {
  get account(): {
    icon: string;
    text: string;
    link?: string;
    auth?: boolean;
  }[] {
    return ACCOUNT.filter((a) => {
      return a.auth ? this.$store.getters.isAuthenticated : !this.$store.getters.isAuthenticated;
    });
  }

  logout(): void {
    this.$store.dispatch(AUTH_LOGOUT).then(() => {
      this.$swal('Success', 'You have been logged out successfully.', 'success').then(() => {
        this.$router.push('/login');
      });
    });
  }

  auth(link: { icon: string; text: string; link?: string; title?: string; auth?: number | undefined }): boolean {
    if (!link.auth) return true;
    if (!this.$store.getters.isAuthenticated) return false;
    let role = this.$store.getters.getProfile.role;
    if (!role) return false;
    role = ROLE[role];
    return role >= link.auth;
  }

  jumpToInventory(): void {
    this.$store.dispatch(USER_REQUEST).then(() => {
      this.$store.commit(
        SET_ACTIVE_CHARACTER,
        this.$store.getters.getProfile.characters.find((character: { _id: string }) => character._id === this.$store.getters.getCharacter._id)
      );
      this.$store.commit(SET_EDIT_CHARACTER, this.$store.getters.getCharacter);
      if (this.$route.name !== 'My Characters') this.$router.push({ name: 'My Characters', params: { _tab: 'tab-Inventory' } });
      else this.$store.commit(TO_INVENTORY, 'tab-Inventory');
    });
  }

  print(...item: unknown[]): void {
    console.log(...item);
  }
}
</script>

<style lang="scss"></style>
