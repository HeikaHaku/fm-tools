<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center" no-gutters>
      <v-card class="pa-16" width="500">
        <v-form>
          <v-text-field readonly disabled v-model="profile.name" label="Username"></v-text-field>
          <v-text-field readonly disabled v-model="profile.email" label="Email Address"></v-text-field>
          <v-text-field readonly disabled v-model="profile.role" label="Role"></v-text-field>
        </v-form>
      </v-card>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';

@Component
export default class Member extends Vue {
  get profile(): unknown {
    return this.$store.getters.getProfile;
  }
}
</script>

<style scoped lang="scss"></style>
