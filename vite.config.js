import { resolve } from 'path';
import { defineConfig } from 'vite';

const pages = [
  'index',
  'platform',
  'hubibi',
  'clients',
  'about',
  'contact',
  'hubs/engage',
  'hubs/commercial',
  'hubs/controls',
  'hubs/govern',
  'hubs/delivery',
  'hubs/vendor',
  'hubs/asset',
];

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((p) => [p.replace(/\//g, '-'), resolve(__dirname, `${p}.html`)]),
      ),
    },
  },
});
