<template>
  <v-menu offset-y left open-on-hover transition="slide-y-transition">
    <template v-slot:activator="{ on, attrs }">
      <v-btn
        v-bind="attrs"
        v-on="on"
        text
        v-if="$store.getters.isAuthenticated && characters && characters.length > 0"
        :title="activeCharacter ? 'Select Character' : ''"
      >
        <v-icon left>{{
          activeCharacter
            ? activeCharacter.partners.length > 1
              ? 'mdi-account-group'
              : activeCharacter.partners.length > 0
              ? 'mdi-account-multiple'
              : 'mdi-account'
            : characters.length > 2
            ? 'mdi-account-group-outline'
            : characters.length > 1
            ? 'mdi-account-multiple-outline'
            : 'mdi-account-outline'
        }}</v-icon>
        {{ activeCharacter ? activeCharacter.name.first + (activeCharacter.name.last ? ' ' + activeCharacter.name.last : '') : 'Select Character' }}
      </v-btn>
    </template>
    <v-list v-if="$store.getters.isAuthenticated && characters && characters.length > 0">
      <v-list-item
        link
        v-for="(character, index) in characters"
        :key="index"
        :title="isActive(character) ? 'Unselect This Character' : 'Select This Character'"
        @click="isActive(character) ? setCharacter(null) : setCharacter(character)"
      >
        <v-list-item-title>{{ character.name.first + (character.name.last ? ' ' + character.name.last : '') }}</v-list-item-title>
        <v-list-item-action>
          <v-icon>{{ character.partners.length > 1 ? 'mdi-account-group' : character.partners.length > 0 ? 'mdi-account-multiple' : 'mdi-account' }}</v-icon>
        </v-list-item-action>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { getUtils } from '@/composables/utils';
import { getStoreUtils } from '@/composables/store';

export default defineComponent({
  setup() {
    const { print } = getUtils();
    const { characters, activeCharacter, setCharacter, isActive } = getStoreUtils();

    return { characters, activeCharacter, print, setCharacter, isActive };
  },
});
</script>

<style lang="scss"></style>
