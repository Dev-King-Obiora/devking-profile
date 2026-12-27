import { defineConfig } from 'astro/config';

// Deployed to GitHub Pages at https://dev-king-obiora.github.io/devking-profile/
export default defineConfig({
  site: 'https://dev-king-obiora.github.io',
  base: '/devking-profile/',
  trailingSlash: 'ignore',
});
