import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  server:{
    port: 3000,
  },
  plugins: [pluginReact()],
  html: {
    favicon: "./public/favicon.ico",
    template: "./index.html",
  },
});
