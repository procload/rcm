import { rename, rmdir } from 'node:fs/promises';

const datedArticle = /^\/\d{4}\/\d{2}\/\d{2}\/[^/]+\/$/;
const archivedProject = /^\/work\/(food52|not-recipes|cladwell|madtree)\/$/;

export function canonicalizeLegacyPath(pathname) {
  return datedArticle.test(pathname) || archivedProject.test(pathname)
    ? pathname.slice(0, -1)
    : pathname;
}

export default {
  name: 'legacy-routes',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      // Cloudflare serves `slug.html` at `/slug` and `slug/index.html` at `/slug/`.
      // New and existing routes intentionally use both conventions.
      for (const { pathname } of pages) {
        const relative = pathname.replace(/^\//, '').replace(/\/?$/, '/');
        const legacy = canonicalizeLegacyPath(`/${relative}`);
        if (legacy.endsWith('/')) continue;

        const folder = new URL(relative, dir);
        await rename(
          new URL('index.html', folder),
          new URL(`${legacy.slice(1)}.html`, dir),
        );
        await rmdir(folder);
      }
    },
  },
};
