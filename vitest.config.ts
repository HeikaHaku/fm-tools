// vitest.config.ts
// import { fileURLToPath } from 'node:url';
import { defineVitestConfig } from '@nuxt/test-utils/config';

import { coverageConfigDefaults } from 'vitest/config';

export default defineVitestConfig({
  test: {
    root: __dirname,
    environment: 'nuxt',
    // you can optionally set Nuxt-specific environment options
    // environmentOptions: {
    //   nuxt: {
    //     rootDir: fileURLToPath(new URL('./playground', import.meta.url)),
    //     domEnvironment: 'happy-dom', // 'happy-dom' (default) or 'jsdom'
    //     overrides: {
    //       // other Nuxt config you want to pass
    //     }
    //   }
    // }
    globals: true,
    coverage: {
      exclude: [
        '*.config.*',
        '**/*.generated.*',
        'modules/runtime-types.codegen.ts',
        // Temporary exclusions
        'shared/zod.ts',
        'shared/zod-typeguards.ts',
        'shared/zod-helpers.ts',
        'shared/type-guards.ts',
        'server/plugins/dumpData.ts',
        // End temporary exclusions
        'scripts/**',
        'app/lib/utils.ts',
        ...coverageConfigDefaults.exclude,
      ],
    },

    alias: [
      {
        find: /^monaco-editor$/,
        replacement:
          __dirname + '/node_modules/monaco-editor/esm/vs/editor/editor.api',
      },
    ],
  },
});
