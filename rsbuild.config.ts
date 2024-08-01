import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { TanStackRouterRspack } from '@tanstack/router-plugin/rspack'


export default defineConfig({
  server:{
    port: 3000,
  },
  plugins: [pluginReact()],
  tools:{
    rspack:{
        plugins: [TanStackRouterRspack],
    },
  },
  html: {
    favicon: "./public/favicon.ico",
    template: "./index.html",
  },
});
