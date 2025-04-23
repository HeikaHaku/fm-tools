import { version } from './package.json';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  auth: {
    webAuthn: true,
  },
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  future: {
    compatibilityVersion: 4,
  },
  modules: [
    '@nuxt/eslint',
    'vuetify-nuxt-module',
    '@pinia/nuxt',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@vueuse/nuxt',
    '@vee-validate/nuxt',
    'shadcn-nuxt',
    '@nuxt/test-utils',
    'nuxt-auth-utils',
  ],

  imports: {
    dirs: ['~~/shared/zod'],
    presets: [
      {
        from: 'zod',
        imports: [{ name: 'z' }],
      },

      {
        from: '@vee-validate/zod',
        imports: [{ name: 'toTypedSchema' }],
      },

      {
        from: '~~/types/runtimeTypes.generated',
        imports: [{ name: 'runtimeTypes' }],
      },
    ],
  },

  nitro: {
    experimental: {
      websocket: true,
    },

    imports: {
      dirs: ['~~/shared/zod'],
      presets: [
        {
          from: 'zod',
          imports: [{ name: 'z' }],
        },

        {
          from: '~~/types/runtimeTypes.generated',
          imports: [{ name: 'runtimeTypes' }],
        },
      ],
    },
  },

  runtimeConfig: {
    public: {
      appVersion: version,
    },
  },

  shadcn: {
    /**
     * Prefix for all the imported component
     */
    prefix: '',
    /**
     * Directory that the component lives in.
     * @default "./components/ui"
     */
    componentDir: './app/components/ui',
  },
});
