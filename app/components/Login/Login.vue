<template>
  <v-container
    class="flex flex-col align-center justify-center px-4 py-12 max-w-[420px] m-auto"
  >
    <v-card elevation="3" class="pa-6 rounded-xl w-100">
      <v-card-title class="text-h5 font-weight-medium text-center mb-6">
        Access Your Account
      </v-card-title>

      <v-tabs align-tabs="center" grow v-model="tab">
        <v-tab value="login" :rounded="false">Login</v-tab>
        <v-tab value="signup" :rounded="false">Sign Up</v-tab>
      </v-tabs>

      <!-- Loading Overlay -->
      <v-fade-transition>
        <v-overlay
          contained
          class="z-10 flex items-center justify-center size-full backdrop-blur bg-black/20"
          scrim
          v-model="isPending"
        >
          <v-progress-circular
            class="drop-shadow-[0_0_8px_rgba(0,245,255,0.6)]"
            indeterminate
            color="secondary"
            :size="96"
            :width="10"
          />
        </v-overlay>
      </v-fade-transition>

      <!-- Error Message -->
      <v-alert
        v-if="errorMessage"
        type="error"
        variant="tonal"
        density="compact"
        class="mb-4"
      >
        {{ errorMessage }}
      </v-alert>

      <v-window class="mt-6" v-model="tab">
        <v-window-item value="login">
          <PasskeyLoginForm :submit="submit" v-model:identity="identity" />

          <v-divider class="my-6 opacity-75!" />

          <v-btn
            variant="text"
            class="text-teal text-subtitle-2 font-weight-medium w-100 mb-2"
            :disabled="!magicLink"
            @click="() => requestMagicLink(identity)"
          >
            Send Magic Link Instead
          </v-btn>

          <v-card-subtitle class="text-caption text-center text-wrap">
            Lost your passkey? A login link will be sent to your email.
          </v-card-subtitle>
        </v-window-item>

        <v-window-item value="signup">
          <PasskeySignupForm :submit="submit" v-model:identity="identity" />
        </v-window-item>
      </v-window>

      <v-divider class="my-6 opacity-75!">Or Continue With</v-divider>

      <!-- OAuth Login Options (Shared by both login and signup) -->
      <v-row justify="center" class="mb-2" dense>
        <v-cols v-for="provider in providers" :key="provider.name" cols="auto">
          <v-btn
            :color="provider.color"
            icon
            class="rounded"
            aria-label="Sign in with {{ provider.name }}"
            @click="handleOAuth(provider)"
          >
            <v-icon>{{ provider.icon }}</v-icon>
          </v-btn>
        </v-cols>
      </v-row>

      <v-card-subtitle class="text-caption text-center mt-4 text-wrap">
        If your OAuth provider doesn't provide a username, you'll be prompted to
        set one after login.
      </v-card-subtitle>
    </v-card>
  </v-container>
</template>

<script lang="ts" setup>
  import { email } from '~~/shared/zod-helpers';

  const tab = ref<'login' | 'signup'>('login');
  const providers = ref([
    {
      name: 'Google',
      icon: 'mdi-google',
      color: 'primary',
    },
    {
      name: 'Discord',
      icon: 'fa:fab fa-discord',
      color: 'indigo',
    },
    {
      name: 'GitHub',
      icon: 'mdi-github',
      color: 'black',
    },
  ]);

  const handleOAuth = (_provider: (typeof providers.value)[number]) => {}; // Implement OAuth login logic here

  const { register, authenticate } = useWebAuthn({
    registerEndpoint: '/api/auth/webauthn/register', // Default
    authenticateEndpoint: '/api/auth/webauthn/authenticate', // Default
  });
  const { fetch: fetchUserSession } = useUserSession();
  const { requestMagicLink } = useUserStore();

  const magicLink = computed(() => email.safeParse(identity.value).success);

  const identity = ref<string>('');
  const isPending = ref(false);
  const errorMessage = ref('');

  const submit = async (values: unknown) => {
    // Minimum loading time after submit. Zero to disable, 400 recommended.
    const MIN_DELAY = 2000;
    const start = Date.now();
    isPending.value = true;
    errorMessage.value = '';
    try {
      const { identity, username } = values as {
        identity: string;
        username?: string;
      };

      console.log(values, identity, username);

      const doWebAuthnSignup = async () => {
        await register({ userName: identity, displayName: username }).then(
          fetchUserSession,
        );
      };

      if (tab.value === 'signup') {
        try {
          await doWebAuthnSignup();
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
          if (err?.data?.retry) {
            console.warn(
              '[auth] We ran into a problem registering your device. Retrying once...',
            );
            await doWebAuthnSignup();
          } else throw err;
        }
      } else await authenticate(identity).then(fetchUserSession);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      const elapsed = Date.now() - start;
      const remaining = Math.max(MIN_DELAY - elapsed, 0);

      setTimeout(
        () =>
          (errorMessage.value =
            err?.data?.message || err?.message || 'Authentication Failed'),
        remaining,
      );
      console.error('[auth]', errorMessage.value);
    } finally {
      const elapsed = Date.now() - start;
      const remaining = Math.max(MIN_DELAY - elapsed, 0);

      setTimeout(() => (isPending.value = false), remaining);
    }
  };
</script>
