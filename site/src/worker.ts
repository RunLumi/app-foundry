import app from '@astrojs/cloudflare/entrypoints/server';
import { legacyRedirect } from './lib/legacy-host.ts';

export default {
  fetch(request, env, ctx) {
    const target = legacyRedirect(request.url);
    return target ? Response.redirect(target, 301) : app.fetch(request, env, ctx);
  },
} satisfies ExportedHandler;
