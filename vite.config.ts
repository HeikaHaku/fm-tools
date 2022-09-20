import { defineConfig, searchForWorkspaceRoot, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import vuetify from 'vite-plugin-vuetify';
import { resolve } from 'path';
import Components from 'unplugin-vue-components/vite';

const title = 'FM Digimon RP Toolkit';

// https://vitejs.dev/config/
export default defineConfig(({ command, mode} ) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    define: {
      __APP_ENV__: env.APP_ENV,
      'process.env': {
        BASE_URL: process.env.BASE_URL,
      },
    },
    plugins: [
      vue(),
      /*vuetify({
        autoImport: true,
        styles: 'expose',
      }),*/
      {
        name: 'html-transform',
        transformIndexHtml(html: string) {
          return html.replace(/<title>(.*?)<\/title>/, `<title>${title}</title>`);
        },
      },
      Components({
        /* options */
      }),
    ],

    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "@/styles/mixins"; @import "@/styles/variables";`,
        },
      },
    },

    resolve: {
      alias: {
        '@': resolve(__dirname, './src'),
        '@c': resolve(__dirname, './src/components'),
        '@d': resolve(__dirname, './src/directives'),
        '@h': resolve(__dirname, './src/composables'),
        '@s': resolve(__dirname, './src/services'),
        '@st': resolve(__dirname, './src/styles'),
        '@t': resolve(__dirname, './src/types'),
      },
      extensions: ['.js', '.json', '.jsx', '.mjs', '.ts', '.tsx', '.vue'],
    },

    server: {
      fs: {
        allow: [searchForWorkspaceRoot(process.cwd())],
      },
    },
  };
});
