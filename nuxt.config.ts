import { version } from './package.json';
import tailwindcss from '@tailwindcss/vite';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    layoutTransition: { mode: 'out-in', name: 'layout' },
    pageTransition: { mode: 'out-in', name: 'page' },
    head: {
      title: 'Fragmented Memories RPG Toolkit',
    },
  },
  auth: {
    webAuthn: true,
    atproto: true,
  },
  compatibilityDate: '2024-11-01',
  css: [
    '~/assets/css/tailwind.css',
    '@fortawesome/fontawesome-free/css/all.css',
  ],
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
    'nuxt-monaco-editor',
  ],

  imports: {
    dirs: ['~~/shared/zod', '~~/shared/type-guards'],
    presets: [
      {
        from: 'zod/v4',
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
      presets: [
        {
          from: 'zod/v4',
          imports: [{ name: 'z' }],
        },

        {
          from: '~~/types/runtimeTypes.generated',
          imports: [{ name: 'runtimeTypes' }],
        },
      ],
    },
  },

  pinia: {
    storesDirs: ['./stores/**'],
  },

  // See: https://nuxtseo.com/docs/robots/getting-started/installation
  robots: {
    blockAiBots: true,
    blockNonSeoBots: true,
  },

  runtimeConfig: {
    public: {
      appVersion: version,
      // Fallback if NUXT_PUBLIC_BASE_URL is not set
      baseUrl: 'http://localhost:3000',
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

  // See: https://nuxtseo.com/docs/sitemap/getting-started/installation
  site: {
    name: 'Fragmented Memories Toolkit',
    url: 'https://fm.omnious.org',
  },

  typescript: {
    typeCheck: true,
  },

  vite: {
    plugins: [
      tailwindcss() as never,
      {
        name: 'monaco-worker-path-normalizer',
        enforce: 'pre',
        resolveId(source) {
          if (
            source.includes('monaco-editor/esm/vs') &&
            source.endsWith('.js')
          ) {
            return source
              .replace('__skip_vite', '')
              .replace(/\\/g, '/')
              .replace(
                process.env.NUXT_PUBLIC_BASE_URL || 'http://localhost:3000',
                '/',
              )
              .replace(/\/\/+/g, '/')
              .replace(/^\//, '');
          }
        },
      },
    ],
  },
});
