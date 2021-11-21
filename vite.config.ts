import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vuetify from '@vuetify/vite-plugin';
import fs from 'fs';
import { resolve } from 'path';

const version = JSON.parse(fs.readFileSync('./package.json').toString()).version || '0.0.0';
//process.env.VITE_PACKAGE_VERSION = `"${version}"`;
const title = 'FM Digimon RP Toolkit';

// https://vitejs.dev/config/
export default defineConfig({
  define: {
    'process.env': {
      PACKAGE_VERSION: `${version}`,
    },
  },
  plugins: [
    vue(),
    vuetify({
      autoImport: true,
      styles: 'expose',
    }),
    {
      name: 'html-transform',
      transformIndexHtml(html: string) {
        return html.replace(/<title>(.*?)<\/title>/, `<title>${title}</title>`);
      },
    },
  ],

  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@c': resolve(__dirname, './src/components'),
      '@d': resolve(__dirname, './src/directives'),
      '@f': resolve(__dirname, './src/components/features'),
      '@h': resolve(__dirname, './src/hooks'),
      '@p': resolve(__dirname, './src/plugins'),
      '@s': resolve(__dirname, './src/services'),
      '@st': resolve(__dirname, './src/styles'),
      '@t': resolve(__dirname, './src/types'),
    },
    extensions: ['.js', '.json', '.jsx', '.mjs', '.ts', '.tsx', '.vue'],
  },
});
