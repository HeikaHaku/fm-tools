<template>
  <div class="profile" style="width: 100%; height: 100%">
    <v-navigation-drawer v-model="drawer" absolute clipped>
      <v-tabs v-model="tab" class="elevation-2 profile-nav" dark grow style="height: 100%">
        <v-tab-item value="tab-Main" style="height: 100%">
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
        <v-tab-item value="tab-Characters" style="height: 100%">
          <v-list dense>
            <v-list-item
              link
              @click="
                tab = 'tab-Main';
                if ($route.path !== '/profile') $router.push('/profile');
                $store.commit('TO_INVENTORY', '');
              "
            >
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
              @click="
                setEditCharacter(character);
                tab = 'tab-Partners';
                $store.commit('TO_INVENTORY', '');
              "
              :class="character._id === editCharacter._id ? 'v-list-item--active primary--text' : ''"
            >
              <v-list-item-action><v-icon></v-icon></v-list-item-action>
              <v-list-item-content>
                <v-list-item-title>{{ formatName(character) }}</v-list-item-title>
              </v-list-item-content>
              <v-list-item-action>
                <v-icon small right>mdi-chevron-right</v-icon>
              </v-list-item-action>
            </v-list-item>
            <v-list-item link @click="setEditCharacter(null)">
              <v-list-item-action>
                <v-icon left small></v-icon>
              </v-list-item-action>
              <v-list-item-content>
                <v-list-item-title>New Character</v-list-item-title>
              </v-list-item-content>
              <v-list-item-action>
                <v-icon right small>mdi-plus</v-icon>
              </v-list-item-action>
            </v-list-item>
          </v-list>
        </v-tab-item>
        <v-tab-item value="tab-Partners" style="height: 100%" v-if="editCharacter">
          <v-list dense>
            <v-list-item
              link
              @click="
                tab = 'tab-Characters';
                if ($route.path !== '/profile/character') $router.push('/profile/character');
                $store.commit('TO_INVENTORY', '');
              "
            >
              <v-list-item-action>
                <v-icon left small>mdi-chevron-left</v-icon>
              </v-list-item-action>
              <v-list-item-content>
                <v-list-item-title>Back to Characters</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
            <v-list-item
              link
              :class="$route.path === '/profile/character' ? 'v-list-item--active primary--text' : ''"
              @click="
                $route.path !== '/profile/character' ? $router.push('/profile/character') : '';
                $store.commit('TO_INVENTORY', '');
              "
            >
              <v-list-item-action>
                <v-icon left small></v-icon>
              </v-list-item-action>
              <v-list-item-content>
                <v-list-item-title>{{ formatName(editCharacter) }}</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
            <v-list-item
              v-for="(partner, index) in partners"
              :key="index"
              @click="setEditPartner(partner)"
              :class="partner._id === editPartner._id ? 'v-list-item--active primary--text' : ''"
            >
              <v-list-item-action><v-icon></v-icon></v-list-item-action>
              <v-list-item-action class="pl-2"><v-icon small left>mdi-subdirectory-arrow-right</v-icon></v-list-item-action>
              <v-list-item-content>
                <v-list-item-title>{{ formatName(partner) }}</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
            <v-list-item link @click="setEditPartner(null)">
              <v-list-item-action>
                <v-icon left small></v-icon>
              </v-list-item-action>
              <v-list-item-content>
                <v-list-item-title>New Partner</v-list-item-title>
              </v-list-item-content>
              <v-list-item-action>
                <v-icon right small>mdi-plus</v-icon>
              </v-list-item-action>
            </v-list-item>
          </v-list>
        </v-tab-item>
      </v-tabs>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%; background: #2d2d2d">
      <router-view style="height: 100%" @deleted="reset" @created="tab = 'tab-Partners'"></router-view>
    </v-main>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, ref, onMounted } from 'vue';
import { PROFILE_NAV } from '@/models/nav';
import { getStoreUtils } from '@/composables/store';
import { useRoute, useRouter } from 'vue-router';
import { getUtils } from '@/composables/utils';

export default defineComponent({
  setup() {
    const route = useRoute();
    const router = useRouter();

    const drawer = ref(true);
    const tab = ref('tab-Main');
    const nav = ref(PROFILE_NAV);

    const { profile, characters, editCharacter, editPartner, setEditCharacter: setEC, setEditPartner: setEP } = getStoreUtils();
    const { print } = getUtils();

    const partners = computed(() => {
      if (!editCharacter.value) return [];
      let character = characters.value.find((c: { _id: any }) => c._id === editCharacter.value._id);
      if (character) return character.partners;
      return [];
    });

    const selected = computed(() => route.name);

    const setEditCharacter = (character: any) => {
      setEC(character);
      if (route.path !== '/profile/character') router.push('/profile/character');
    };

    const setEditPartner = (partner: any) => {
      setEP(partner);
      if (route.path !== '/profile/partner') router.push('/profile/partner');
    };

    const formatName = (character: { name: { first: any; last: any } }) => {
      if (!character || !character.name) return '';
      return `${character.name.first}${character.name.last ? ` ${character.name.last}` : ''}`;
    };

    const reset = () => {
      if (route.path === '/profile/character') {
        router.push('/profile');
        tab.value = 'tab-Characters';
      } else if (route.path === '/profile/partner') router.push('/profile/character');
    };

    onMounted(() => {
      tab.value =
        route.name === 'Profile' ? 'tab-Main' : route.name === 'My Characters' ? 'tab-Characters' : route.name === 'My Partners' ? 'tab-Partners' : '';
    });

    return {
      drawer,
      tab,
      nav,
      profile,
      characters,
      editCharacter,
      editPartner,
      print,
      partners,
      selected,
      setEditCharacter,
      setEditPartner,
      formatName,
      reset,
    };
  },
});
</script>

<style lang="scss">
.profile-nav .v-tabs-bar {
  height: fit-content;
}
.profile-nav .v-tabs-items {
  height: 100%;
}
</style>
