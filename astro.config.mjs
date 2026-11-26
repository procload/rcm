import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { site } from './src/data/site.ts';
import legacyRoutes, {
  canonicalizeLegacyPath,
} from './src/integrations/legacy-routes.mjs';

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (url) => !['/404.html', '/404/'].includes(new URL(url).pathname),
      serialize: (item) => {
        const url = new URL(item.url);
        url.pathname = canonicalizeLegacyPath(url.pathname);
        return { ...item, url: url.href };
      },
    }),
    legacyRoutes,
  ],
});
