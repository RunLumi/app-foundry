import { bindings, defineConfig, triggers } from 'cf/config';

/** The Worker "tiniapps" serves runlumi.app/apps and redirects the legacy host tiniapps.runlumi.app to it. */
export default defineConfig({
  worker: {
    name: 'tiniapps',
    entrypoint: './src/worker.ts',
    compatibilityDate: '2026-11-08',
    compatibilityFlags: ['nodejs_compat', 'global_fetch_strictly_public'],
    workersDev: false,
    domains: ['tiniapps.runlumi.app'],
    triggers: [
      triggers.fetch({ pattern: 'runlumi.app/apps', zone: 'runlumi.app' }),
      triggers.fetch({ pattern: 'runlumi.app/apps/*', zone: 'runlumi.app' }),
    ],
    env: { ASSETS: bindings.assets() },
  },
});
