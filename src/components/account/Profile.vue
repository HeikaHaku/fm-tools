<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center" no-gutters>
      <v-card class="pa-16">
        <center>
          <v-row>Username: {{ profile.name }}</v-row>
          <v-row>Email: {{ profile.email }}</v-row>
          <v-row v-if="profile.role"> Role: {{ profile.role }}</v-row>
        </center>
      </v-card>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { mapState } from 'vuex';

@Component({
  computed: mapState({ profile: (state) => (state as { user: { profile: unknown } }).user.profile }),
})
export default class Home extends Vue {}
</script>

<style scoped lang="scss"></style>
