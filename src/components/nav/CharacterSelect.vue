<template>
  <v-menu offset-y left open-on-hover transition="slide-y-transition">
    <template v-slot:activator="{ on, attrs }">
      <v-btn
        v-if="store.getters.isAuthenticated && characters && characters.length > 0"
        v-bind="attrs"
        text
        :title="activeCharacter ? 'Select Character' : ''"
        v-on="on"
      >
        <v-icon left :icon="icon" />
        {{ activeCharacter ? name(activeCharacter) : 'Select Character' }}
      </v-btn>
    </template>
    <v-list v-if="store.getters.isAuthenticated && characters && characters.length > 0">
      <v-list-item
        v-for="(character, index) in characters"
        :key="index"
        link
        :title="isActive(character) ? 'Unselect this character' : 'Select this character'"
        @click="setCharacter(isActive(character) ? null : character)"
      >
        <v-list-item-title>{{ name(character) }}</v-list-item-title>
        <v-list-item-action>
          <v-icon :icon="getIcon(character)" />
        </v-list-item-action>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script lang="ts" setup>
import { getUtils, getStoreUtils } from '@h/index';
import { useStore } from 'vuex';
import { computed } from 'vue';
import { Character } from 'fm-tools';

const { print } = getUtils();
const { characters, activeCharacter, setCharacter, isActive } = getStoreUtils();
const store = useStore();

const getIcon = (character: Character) => {
  if (character.partners.length > 1) return 'mdi-account-group';
  else if (character.partners.length > 0) return 'mdi-account-multiple';
  else return 'mdi-account';
};

const icon = computed(() => {
  if (activeCharacter.value) {
    return getIcon(activeCharacter.value);
  } else {
    if (characters.value.length > 2) return 'mdi-account-group-outline';
    else if (characters.value.length > 1) return 'mdi-account-multiple-outline';
    else return 'mdi-account-outline';
  }
});

const name = (character: Character) => computed(() => character?.name.first + (character?.name.last ? ' ' + character.name.last : ''));
</script>
