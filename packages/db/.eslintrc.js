module.exports = {
  root: true,
  env: {
    node: true,
  },
  plugins: ['eslint-plugin-prettier'],
  parserOptions: {
    ecmaVersion: 2020,
  },
  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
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
  },
};
