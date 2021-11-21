/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('fs');
const webpack = require('webpack');
const path = require('path');
const resolve = path.resolve;

const packageJson = fs.readFileSync('./package.json');
const version = JSON.parse(packageJson).version || '0.0.0';

process.env.VUE_APP_PACKAGE_VERSION = `${version}`;

module.exports = {
  transpileDependencies: ['vuetify'],
  configureWebpack: {
    resolve: {
      alias: {
        '@': resolve(__dirname, './src'),
        '@c': resolve(__dirname, './src/components'),
        '@d': resolve(__dirname, './src/directives'),
        '@f': resolve(__dirname, './src/components/features'),
        '@h': resolve(__dirname, './src/composables'),
        '@m': resolve(__dirname, './src/models'),
        '@p': resolve(__dirname, './src/plugins'),
        '@s': resolve(__dirname, './src/services'),
        '@st': resolve(__dirname, './src/styles'),
        '@t': resolve(__dirname, './src/types'),
      },
      extensions: ['.js', '.json', '.jsx', '.mjs', '.ts', '.tsx', '.vue'],
      //modules: [path.resolve('src'), 'node_modules'],
    },
  },
  chainWebpack: (config) => {
    config.plugin('html').tap((args) => {
      args[0].title = 'FM Digimon RP Toolkit';
      return args;
    });
  },
};
