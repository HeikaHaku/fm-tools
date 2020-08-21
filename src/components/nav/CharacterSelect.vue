<template>
  <v-menu offset-y>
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
      <v-btn @click="showNewCharacter()" v-bind="attrs" v-on="on" text v-else-if="$store.getters.isAuthenticated">
        <v-icon left>mdi-account-multiple-plus</v-icon>
        New Character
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
      <v-list-item link @click="showNewCharacter()">
        <v-list-item-title>
          New Character
        </v-list-item-title>
        <v-list-item-action>
          <v-icon>mdi-account-multiple-plus</v-icon>
        </v-list-item-action>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script lang="ts">
import { Component, Vue } from 'vue-property-decorator';
import { SET_ACTIVE_CHARACTER } from '@/store/actions/characters';

@Component
export default class CharacterSelect extends Vue {
  get characters(): unknown[] {
    return this.$store.getters.getCharacters;
  }

  get activeCharacter(): unknown {
    return this.$store.getters.getCharacter;
  }

  print(...item: unknown[]): void {
    console.log(...item);
  }

  setCharacter(character: unknown): void {
    this.$store.commit(SET_ACTIVE_CHARACTER, character);
  }

  isActive(character: { _id: unknown }): boolean {
    if (this.activeCharacter) return (this.activeCharacter as { _id: unknown })._id === character._id;
    return false;
  }

  showNewCharacter(): void {
    this.$emit('show-new-character', true);
  }
}
</script>

<style lang="scss"></style>
