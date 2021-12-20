<template>
  <v-container fluid fill-height class="container">
    <v-row align="center" justify="center" no-gutters>
      <v-card class="pa-16">
        <p>Welcome to Haku's Fragmented Memories RP Toolkit.</p>
        Select a tool from the Navbar or click
        <a href="http://fragmentedmemories.jcink.net">here</a> to return to the forum.
        <p>
          <br />
          (Note that since I don't have access to the database for the forum,
          <br />
          you'll need to register here separately to use some of these tools.)
        </p>
      </v-card>
    </v-row>
  </v-container>
</template>

<style scoped lang="scss">
a {
  color: rgb(var(--v-theme-secondary));

  &:visited {
    color: rgb(var(--v-theme-secondary-darken-1));
  }
}

.container {
  height: 100%;
  position: relative;

  .v-row {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}
</style>
