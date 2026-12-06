# Working on this site

This is Ryan Merrill’s personal practice site. Use the Research Practitioner handoff as the visual reference. Preserve the paper and research-blue palette, editorial rails, Newsreader display type, IBM Plex body and labels, and the restrained figure treatments.

- Build with static Astro, TypeScript, local Markdown, and native CSS.
- Use the semantic `--rm-*` tokens and shared layout and figure styles for recurring patterns. Keep scoped rules close to new components.
- Write semantic, usable HTML. Preserve the mobile reading order, visible keyboard focus, and standalone descriptions for meaningful diagrams. Check WCAG 2.2 AA behavior.
- Keep standard pages free of client scripts. Work filtering is progressive enhancement. The mobile menu uses native dialog commands with a footer fallback.
- Add projects through the validated collection. Keep capability copy and external URLs in typed data. Preserve old article titles, dates, media, and canonical URLs.
- Confirm public provenance and approval before adding employer details or screenshots. Use only clearly labeled conceptual figures for professional systems.
- Spellbooks Lab is the studio, Spellbooks Learn is a product, and The Grimoire is the technical journal. Link to them directly. Keep builds and renders independent of their availability.
- Use dependencies only when they serve a requirement that Astro, HTML, or CSS cannot meet. Keep the pnpm lockfile and Node pin current together.

Run `pnpm check`, `pnpm lint`, `pnpm build`, and `pnpm test`. Compare interface changes with the design handoff before changing visual snapshots. Use Wrangler for redirect and 404 tests. See [deployment](docs/deployment.md) for release steps.
