'use strict';
const path = require('node:path');
const react = require('@vitejs/plugin-react');
const { defineConfig } = require('vitest/config');

const config = defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
      '@packages': path.resolve(__dirname, '../../packages'),
      '@apps': path.resolve(__dirname, '../../apps'),
      '@tooling': path.resolve(__dirname, '../../tooling'),
    },
  },
});

module.exports = config;
