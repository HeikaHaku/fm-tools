/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('fs');
const path = require('path');
const resolve = path.resolve;
const circular = require('circular-dependency-plugin');

const packageJson = fs.readFileSync('./package.json');
const version = JSON.parse(packageJson).version || '0.0.0';

process.env.VUE_APP_PACKAGE_VERSION = `${version}`;

module.exports = {
  css: {
    loaderOptions: {
      // pass options to sass-loader
      sass: {
        additionalData: `@import "@/styles/mixins"; @import "@/styles/variables";`,
      },
    },
  },
  transpileDependencies: ['vuetify'],
  configureWebpack: {
    resolve: {
      alias: {
        '@': resolve(__dirname, './src'),
        '@c': resolve(__dirname, './src/components'),
        '@d': resolve(__dirname, './src/directives'),
        '@s': resolve(__dirname, './src/services'),
        '@st': resolve(__dirname, './src/styles'),
      },
      extensions: ['.js', '.json', '.jsx', '.mjs', '.ts', '.tsx', '.vue'],
      //modules: [path.resolve('src'), 'node_modules'],
    },
  },
  pluginOptions: {
    vuetify: {},
  },
  chainWebpack: (config) => {
    config.plugin('html').tap((args) => {
      args[0].title = 'FM Digimon RP Toolkit';
      return args;
    });

    config.plugin('circular').use(
      new circular({
        exclude: /a\.js|node_modules/,
        include: /src/,
        failOnError: true,
        allowAsyncCycles: true,
        cwd: process.cwd(),
      })
    );
  },
};
