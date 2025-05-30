<template>
  <v-container
    class="fill-height d-flex flex-column align-center justify-center text-center"
  >
    <!-- <v-row align="center" justify="center" no-gutters>
    <v-card class="pa-16">
      <p>Welcome to Haku's Fragmented Memories RP Toolkit.</p>
      Select a tool from the Navbar or click
      <a href="http://fragmentedmemories.jcink.net">here</a> to return to the
      forum.
      <p>
        <br />
        (Note that since I don't have access to the database for the forum,
        <br />
        you'll need to register here separately to use some of these tools.)
      </p>
    </v-card>
  </v-row> -->
    <v-card elevation="1" class="pa-8 rounded-xl" max-width="600">
      <v-card-title class="text-h4 font-weight-medium text-wrap">
        Welcome to the Fragmented Memories Toolkit
      </v-card-title>

      <v-card-subtitle class="text-body-1 text-medium-emphasis mt-2 text-wrap">
        Tools and utilities to support the Fragmented Memories forum: character
        sheets, shops, inventories, calculators, and more.
      </v-card-subtitle>

      <v-divider class="my-6 opacity-50!" />

      <v-row dense justify="center">
        <v-col v-if="loggedIn" cols="12" sm="6">
          <v-btn
            :to="`/profile/${user!.name}/?tab=characters`"
            color="primary"
            block
            variant="flat"
            prepend-icon="mdi-account-group"
            class="rounded-lg"
          >
            Characters
          </v-btn>
        </v-col>
        <v-col cols="12" sm="6">
          <v-btn
            to="/epcalc"
            color="deep-purple"
            block
            variant="flat"
            prepend-icon="mdi-calculator-variant"
            class="rounded-lg"
          >
            EP Calculator
          </v-btn>
        </v-col>
      </v-row>

      <v-divider class="my-6 opacity-50!" />

      <v-btn
        href="http://fragmentedmemories.jcink.net"
        target="_blank"
        rel="noopener"
        variant="text"
        color="teal-accent-4"
        prepend-icon="mdi-open-in-new"
      >
        Return to Fragmented Memories
      </v-btn>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
  definePageMeta({
    name: 'Home',
    icon: 'mdi-home',
  });

  const { loggedIn, user } = useUserSession();
</script>

<style lang="scss" scoped>
  .v-container {
    height: 100%;
  }

  a {
    &,
    &:visited {
      color: rgb(var(--v-theme-primary));
    }
  }
</style>
