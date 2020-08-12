<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center">
      <v-card class="pa-16">
        <center>
          <p>Welcome the Admin Control Panel</p>
          Please pick an option from the sidebar.
        </center>
      </v-card>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';

@Component
export default class AdminHome extends Vue {}
</script>

<style lang="scss" scoped></style>
