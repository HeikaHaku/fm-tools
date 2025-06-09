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

      <ModalShop v-if="route.path !== '/shop'" />

      <ModalCharacter />

      <UserMenu />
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
      <v-container fluid fill-height class="pa-6 relative">
        <NuxtPage />

        <ClientOnly>
          <div class="absolute top-0 right-0 mr-6 mt-6 flex flex-col gap-4">
            <template v-for="(value, key) in cartSize" :key="key">
              <v-badge v-if="value > 0" color="error" :content="value">
                <v-btn
                  stacked
                  size="x-small"
                  rounded="circle"
                  density="default"
                  class="h-12! w-12! max-h-12! max-w-12! min-w-0!"
                  :color="key === 'buy' ? 'primary' : 'error'"
                  @click="cartState = { mode: key, active: true }"
                >
                  <v-icon class="text-2xl!">mdi-cart-variant</v-icon>
                </v-btn>
              </v-badge>
            </template>
          </div>

          <ShopCart
            v-if="cartSize.buy > 0 || cartSize.sell > 0"
            :mode="cartState.mode"
            v-model:active="cartState.active"
          />
        </ClientOnly>
      </v-container>
    </v-main>
  </v-app>
</template>

<script lang="ts" setup>
  import type { User } from '#auth-utils';
  import type { RouteRecordNormalized } from 'vue-router';

  const drawer = ref(true);
  const mini = ref(false);
  const copiedTooltip = ref(false);

  const { mobile: _mobile } = useDisplay();
  const isMobile = computed(() => _mobile.value);

  const { user } = useUserSession();
  const userStore = useUserStore();

  const { cartSize } = storeToRefs(userStore);

  const cartState = ref({ mode: 'buy', active: false } as {
    mode: CartType;
    active: boolean;
  });

  const route = useRoute();
  const router = useRouter();

  const { copy } = useClipboard();

  // Check if the user is authorized to access the route based on their role
  // Note: This is only hiding the nav items, not preventing access to the route.
  // All staff can access all routes, this is only for hiding unfinished features
  // from staff who may not want to see unfinished features.
  // Actual route prevention is handled in middleware, which, as noted,
  // does not block staff access to any routes.
  function isAuthorized(
    route: RouteRecordNormalized,
    user: User | null,
  ): boolean {
    if (!route.meta.role) return true;
    if (!user) return false;
    // If no role is specified, it's public, therefore index 0
    // route.meta.role is required to be one of the RoleType values
    // and so cannot be invalid, just undefined, in which case it
    // is a public route.
    const requiredRole = runtimeTypes.RoleType.findIndex(
      (r) => r === (route.meta.role || 'Member'),
    );

    const requiredRoleIndex = requiredRole === -1 ? 0 : requiredRole; // Default to 0 if not found

    // If the user has no role, restrict them to public routes
    // For example, a user who has not logged in
    // Route middleware will handle requiring login for protected routes
    // but public routes will still be shown in the nav
    const userRole = runtimeTypes.RoleType.findIndex(
      (r) => r === (user.role || 'Member'),
    );

    const userRoleIndex = userRole === -1 ? 0 : userRole; // Default to 0 if not found
    return userRoleIndex >= requiredRoleIndex;
  }

  const navItems = computed(() =>
    router
      .getRoutes()
      .filter(
        (r) => r.meta.icon && (!r.meta.role || isAuthorized(r, user.value)),
      )
      .map((r) => ({
        title: r.name,
        to: r.path,
        icon: r.meta.icon,
        label: r.meta.label,
      }))
      .sort((a, b) => a.to.localeCompare(b.to)),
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
