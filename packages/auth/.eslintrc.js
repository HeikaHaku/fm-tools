module.exports = {
  root: true,

  env: {
    node: true,
    'vue/setup-compiler-macros': true,
  },

  extends: ['plugin:vue/vue3-recommended', 'eslint:recommended', '@vue/typescript/recommended', '@vue/prettier', '@vue/prettier/@typescript-eslint'],

  parserOptions: {
    //parser: 'babel-eslint',
    ecmaVersion: 2020,
    /*ecmaFeatures: {
      legacyDecorators: true,
    },*/
  },

  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    'prettier/prettier': [
      'error',
      {
        endOfLine: 'auto',
        printWidth: 160,
      },
    ],
    'max-len': [
      'error',
      {
        code: 240,
      },
    ],
    'eol-last': 0,
    'vue/attributes-order': [
      'warn',
      {
        order: [
          'SLOT',
          'GLOBAL',
          'CONDITIONALS',
          'LIST_RENDERING',
          'UNIQUE',
          'DEFINITION',

          'RENDER_MODIFIERS',
          'OTHER_DIRECTIVES',
          'OTHER_ATTR',
          'TWO_WAY_BINDING',
          'EVENTS',
          'CONTENT',
        ],
        alphabetical: false,
      },
    ],
  },

  overrides: [
    {
      files: ['**/__tests__/*.{j,t}s?(x)', '**/tests/unit/**/*.spec.{j,t}s?(x)'],
      env: {
        jest: true,
      },
    },
  ],
};
