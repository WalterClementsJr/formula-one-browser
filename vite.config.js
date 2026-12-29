import { svelteDevtools } from '@sveltejs/vite-devtools-svelte';
import { enhancedImages } from '@sveltejs/enhanced-img';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    svelteDevtools(),
    enhancedImages(),
    sveltekit({
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
      },
      adapter: adapter({
        // default options are shown. On some platforms
        // these options are set automatically — see below
        pages: 'build',
        assets: 'build',
        fallback: '404.html',
        precompress: false,
        strict: true,
      }),
      paths: {
        base: process.argv.includes('dev') ? '' : process.env.BASE_PATH,
        relative: false,
      },
      prerender: {
        handleUnseenRoutes: 'warn',
        handleHttpError: ({ path, message }) => {
          // ignore deliberate link to 404 page
          if (/\.(png|jpe?g|gif|webp|svg|avif)$/i.test(path)) {
            return;
          }
          // otherwise fail the build
          throw new Error(message);
        },
      },
    }),
  ],
  devtools: { apply: 'serve', clientAuth: true },
});
