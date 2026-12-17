# Content authoring

## Projects

Create a Markdown file in `src/content/projects/`. The filename is the route slug. Use an unused project code, a short title and summary, the relevant professional or independent group, and one or more discipline codes. Keep the work index concise.

```yaml
---
code: W–07
title: Project name
summary: What the project investigates or produces.
context: The context for the work
group: independent
type: Research prototype
disciplines: [P, D]
template: brief
draft: true
---
```

Use the body for the narrative. The existing detailed entries illustrate the independent project and professional paper layouts. Reserve `featured: true` for the single project with a suitable lead figure. A draft stays out of the index, generated routes, and sitemap. Check rendering locally with `draft: false` in a private working copy.

For a homepage entry in Selected decisions, add a `decision` object with a `title` and a short `description`. The optional `label` defaults to the project title. Entries follow project code order. The decision title also introduces the project’s social description, so choose a question or statement that makes sense on its own.

Keep original imagery in `src/assets/`. Use Astro image components for new images, with dimensions and useful alternatives. Identify authentic artifacts and describe conceptual graphics as such. Verify rights and publication approval for employer artifacts, internal details, and screenshots.

## Practice and links

Edit collaboration field descriptions and discipline classifications together in `src/data/capabilities.ts`. The homepage and Collaborate share those field names and anchors. Keep profiles, contact, and off-site URLs in `src/data/site.ts`.

## Historical writing

Preserve the original title, date, and `legacyPath`. Keep original media and attribution. Edit the Markdown only where an archival correction is necessary. Re-run the migration suite for changes to URLs, redirects, or historical images. Recent technical writing belongs in The Grimoire.
