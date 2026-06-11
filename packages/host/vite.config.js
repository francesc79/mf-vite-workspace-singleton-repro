import { federation } from '@module-federation/vite';
import { defineConfig } from 'vite';

// Two interdependent WORKSPACE packages shared as SINGLETONS:
//   @repro/core  -> depends on @repro/shared-lib (calls makeStore() at top level)
//
// `@repro/core` is listed BEFORE `@repro/shared-lib` so the MF init loop calls
// loadShare('@repro/core') first. Evaluating @repro/core synchronously needs
// @repro/shared-lib's `makeStore`, but shared-lib's share cache is not
// populated yet -> the loadShare wrapper takes the deferred (1.16.6) branch.
export default defineConfig({
  plugins: [
    federation({
      name: 'host',
      filename: 'remoteEntry.js',
      manifest: true,
      dts: false,
      remotes: {},
      exposes: {},
      shared: {
        '@repro/core': { singleton: true },
        '@repro/shared-lib': { singleton: true },
      },
      runtime: 'enhanced',
    }),
  ],
  build: {
    target: 'esnext',
  },
  preview: {
    port: 4173,
  },
});
