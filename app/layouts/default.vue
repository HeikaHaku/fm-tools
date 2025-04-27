<template>
  <v-app>
    <!-- App Bar -->
    <v-app-bar app flat density="comfortable" class="bg-surface">
      <template #prepend>
        <v-app-bar-nav-icon @click="drawer = !drawer" />
      </template>
      <v-toolbar-title class="text-h6 ps-4">
        Fragmented Memories Toolkit &#8212; {{ route.name }}
      </v-toolbar-title>
      <v-spacer />

      <v-btn icon @click="toggleTheme">
        <v-icon :icon="themeIcon" />
        <v-tooltip activator="parent">Toggle Theme</v-tooltip>
      </v-btn>

      <ModalCharacter />

      <UserMenu />
      <!--
        <v-menu>
          <template #activator="{ props }">
            <v-btn icon v-bind="props">
              <v-avatar size="32">
                <v-img src="/avatar.jpg" alt="Avatar" />
              </v-avatar>
            </v-btn>
          </template>
          <v-list>
            <v-list-item title="Switch Character" />
            <v-list-item title="Account Settings" />
            <v-list-item title="Logout" />
          </v-list>
        </v-menu>
        -->
    </v-app-bar>

    <!-- Navigation Drawer -->
    <v-navigation-drawer
      :rail="!isMobile && mini"
      app
      class="bg-surface"
      temporary
      :scrim="false"
      v-model="drawer"
    >
      <div
        v-click-outside="{
          handler: () => (drawer = false),
          closeConditional: () => drawer,
        }"
        class="h-full"
      >
        <v-list density="compact" nav>
          <v-list-item
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            router
            :prepend-icon="item.icon"
            class="rounded-lg"
            :disabled="route.path === item.to"
          >
            <v-list-item-title v-if="!mini">
              {{ item.label ?? item.title }}</v-list-item-title
            >
          </v-list-item>
        </v-list>

        <v-tooltip
          v-if="config.public.appVersion"
          location="top"
          :open-on-hover="false"
          v-model="copiedTooltip"
        >
          <template #activator="{ props }">
            <span
              class="text-caption position-absolute bottom-4 left-1/2 -translate-x-1/2 select-none cursor-pointer"
              v-bind="props"
              @click="handleCopy"
            >
              {{ config.public.appVersion }}
            </span>
          </template>
          Copied
        </v-tooltip>
      </div>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-main fill-height class="bg-background">
      <v-container fluid fill-height class="pa-6">
        <NuxtPage />
      </v-container>
    </v-main>
  </v-app>
</template>

<script lang="ts" setup>
  const drawer = ref(true);
  const mini = ref(false);
  const copiedTooltip = ref(false);

  const { mobile: _mobile } = useDisplay();
  const isMobile = computed(() => _mobile.value);

  const { user } = useUserSession();

  const route = useRoute();
  const router = useRouter();

  const { copy } = useClipboard();

  const navItems = computed(() =>
    router
      .getRoutes()
      .filter(
        (r) =>
          r.meta.icon &&
          (!r.meta.role ||
            (user.value?.role && r.meta.role === user.value?.role)),
      )
      .map((r) => ({
        title: r.name,
        to: r.path,
        icon: r.meta.icon,
        label: r.meta.label,
      })),
  );

  const _theme = useTheme();

  const themeIcon = computed(() => {
    return _theme.global.current.value.dark
      ? 'mdi-weather-night'
      : 'mdi-white-balance-sunny';
  });

  function toggleTheme() {
    _theme.global.name.value = _theme.global.current.value.dark
      ? 'light'
      : 'dark';
  }

  const config = useRuntimeConfig();

  const handleCopy = () => {
    copy(config.public.appVersion);
    copiedTooltip.value = true;
    setTimeout(() => (copiedTooltip.value = false), 2000);
  };
</script>

<style lang="scss" scoped>
  .v-container {
    height: 100%;
  }
</style>
