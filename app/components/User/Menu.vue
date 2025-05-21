<template>
  <template v-if="loggedIn">
    <UserDropdown v-bind="{ user, logout: clear }" />
  </template>
  <template v-else>
    <v-dialog class="max-w-[420px]">
      <template #activator="{ props }">
        <v-btn
          v-bind="props"
          class="ma-2"
          color="primary"
          variant="text"
          rounded="1"
        >
          <template #prepend>
            <v-icon icon="mdi-login" />
          </template>
          Login
        </v-btn>
      </template>

      <Login />
    </v-dialog>
  </template>
</template>

<script langs="ts" setup>
  const { user, clear, loggedIn } = useUserSession();
</script>

<style lang="scss" scoped></style>
