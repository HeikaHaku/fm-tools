// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: [
    '@nuxt/eslint',
    'vuetify-nuxt-module',
    '@pinia/nuxt',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@vueuse/nuxt',
    'nuxt-auth-utils',
    '@vee-validate/nuxt',
    'shadcn-nuxt',
    '@nuxt/test-utils',
  ],

  imports: {
    dirs: ['~/shared/zod'],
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
        from: '~/types/runtimeTypes.generated',
        imports: [{ name: 'runtimeTypes' }],
      },
    ],
  },

  nitro: {
    experimental: {
      websocket: true,
    },

    imports: {
      dirs: ['~/shared/zod'],
      presets: [
        {
          from: 'zod',
          imports: [{ name: 'z' }],
        },

        {
          from: '~/types/runtimeTypes.generated',
          imports: [{ name: 'runtimeTypes' }],
        },
      ],
    },
  },
});
