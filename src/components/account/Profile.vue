<template>
  <div class="profile" style="width: 100%; height: 100%;">
    <v-navigation-drawer v-model="drawer" absolute clipped>
      <v-tabs v-model="tab" class="elevation-2 profile-nav" dark grow style="height: 100%;">
        <v-tab-item value="tab-Main" style="height: 100%;">
          <perfect-scrollbar>
            <v-list dense>
              <v-list-item
                link
                :disabled="i.text === selected"
                v-for="(i, index) in nav"
                :key="index"
                :to="i.link ? i.link : ''"
                :class="i.text === selected ? 'v-list-item--active primary--text' : ''"
                @click="tab = i.tab ? i.tab : tab"
              >
                <v-list-item-action>
                  <v-icon>{{ i.icon }}</v-icon>
                </v-list-item-action>
                <v-list-item-content>
                  <v-list-item-title>{{ i.title || i.text }}</v-list-item-title>
                </v-list-item-content>
                <v-list-item-action>
                  <v-icon small v-if="i.text !== selected">mdi-chevron-right</v-icon>
                </v-list-item-action>
              </v-list-item>
            </v-list>
          </perfect-scrollbar>
        </v-tab-item>
        <v-tab-item value="tab-Characters" style="height: 100%;">
          <v-list dense>
            <v-list-item link @click="tab = 'tab-Main'">
              <v-list-item-action>
                <v-icon left small>mdi-chevron-left</v-icon>
              </v-list-item-action>
              <v-list-item-content>
                <v-list-item-title> Go Back</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
            <v-list-item
              v-for="(character, index) in characters"
              :key="index"
              @click="setEditCharacter(character)"
              :class="character._id === editCharacter._id ? 'v-list-item--active primary--text' : ''"
            >
              <v-list-item-action><v-icon></v-icon></v-list-item-action>
              <v-list-item-content>
                <v-list-item-title>{{ formatName(character) }}</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-tab-item>
      </v-tabs>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%; background: #2d2d2d;">
      <router-view style="height: 100%;"></router-view>
    </v-main>
  </div>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { PROFILE_NAV } from '@/models/nav';
import { SET_EDIT_CHARACTER } from '@/store/actions/characters';

@Component
export default class Home extends Vue {
  drawer = true;
  tab = 'tab-Main';

  get profile(): unknown {
    return this.$store.getters.getProfile;
  }

  get characters(): unknown[] {
    return this.$store.getters.getCharacters;
  }

  get selected(): string | null | undefined {
    return this.$route.name;
  }

  get editCharacter(): unknown {
    return this.$store.getters.getEditCharacter || { _id: null };
  }

  setEditCharacter(character: unknown): void {
    this.$store.commit(SET_EDIT_CHARACTER, character);
    if (this.$route.path !== '/profile/edit-character') this.$router.push('/profile/edit-character');
  }

  nav = PROFILE_NAV;

  print(...items: unknown[]): void {
    console.log(...items);
  }

  formatName(character: { name: { first: string; last?: string } }): string {
    return character.name.first + (character.name.last ? ' ' + character.name.last : '');
  }
}
</script>

<style lang="scss">
.profile-nav .v-tabs-bar {
  height: fit-content;
}
.profile-nav .v-tabs-items {
  height: 100%;
}
</style>
