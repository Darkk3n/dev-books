// @ts-check
import node from '@astrojs/node';
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: node({
    mode: 'standalone'
  }),
  vite: {
    plugins: [tailwindcss()]
  },
  env: {
    schema: {
      SHOW_BUY_BUTTON: envField.boolean({ context: 'server', access: 'public', default: true }),
      SCORE_API_ENDPOINT: envField.string({ context: 'server', access: 'public' }),
    }
  }
});