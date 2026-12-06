# Ryan Merrill · Design & Engineering Practice

A static Astro site for Ryan Merrill’s practice, selected work, and historical writing. The site uses the Research Practitioner handoff, local Markdown, native CSS, and self-hosted fonts.

## Local development

Install the Node version in `.node-version` and the pinned pnpm version in `package.json`. Corepack can activate pnpm automatically.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Local development needs no API keys. `pnpm build` writes the complete site to `dist/`. Use `pnpm preview:cloudflare` after building to check the deployed routing and headers locally. `pnpm preview` serves the Astro build without Cloudflare’s redirect rules.

## Content

Projects live in `src/content/projects/`. Edit collaboration fields in `src/data/capabilities.ts` and contact or external links in `src/data/site.ts`. The Writing bibliography and its feeds derive from `src/content/archive/`.

- [Content authoring](docs/content-authoring.md) covers new projects, figures, and archive corrections.
- [Design system](docs/design-system.md) covers tokens, layouts, and visual review.
- [Migration](docs/migration.md) records original URLs and exceptions.
- [Deployment](docs/deployment.md) covers preview, production, and rollback.

## Checks

```sh
pnpm check
pnpm lint
pnpm build
pnpm exec playwright install chromium firefox webkit
pnpm test
```

`pnpm format` formats source without reformatting original archive Markdown. `pnpm test` checks browser flows, accessibility, responsive reflow, and legacy URL migration on Wrangler. Use `SITE_TEST_URL=https://… pnpm test:migration` to validate a deployed preview and `pnpm test:visual` to review visual changes in the pinned Chromium build.
