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

// GitHub Pages project site: https://<user>.github.io/<repo>/
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  base,
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((p) => [p.replace(/\//g, '-'), resolve(__dirname, `${p}.html`)]),
      ),
    },
  },
});
