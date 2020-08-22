<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center" no-gutters>
      <v-card class="pa-16">
        <center>
          <p>
            Welcome to Haku's Fragmented Memories RP Toolkit.
          </p>
          Select a tool from the Navbar or click
          <a href="http://fragmentedmemories.jcink.net">Here</a> to return to the forum.
          <p>
            <br />
            (Note that since I don't have access to the database for the forum,
            <br />
            you'll need to register here separately to use some of these tools.)
          </p>
        </center>
      </v-card>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';

@Component
export default class Home extends Vue {}
</script>

<style scoped lang="scss"></style>
