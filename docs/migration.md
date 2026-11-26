# Legacy migration

The previous site used Middleman and was served by Netlify. The live /writing/ index linked 55 articles, with the latest dated February 23, 2021. The working tree source was at 1244683, and the tracked origin/gh-pages snapshot was at fbc103f from September 2018. The Netlify output includes later posts than the branch snapshot.

## Inventory and backups

The [migration manifest](migration-manifest.json) records the article and project addresses, original image and icon paths, feeds, redirects, and expected 404 responses. The pre-migration crawl checked the live index, dated source and applicable built paths. It saved 239 public responses, including the full article corpus and its .html aliases. The old site had no live sitemap or robots file.

Private local backups from the audit are in /tmp/rcm-migration.2L4JVZ/. The original-source.tar.gz file is the original Git tree, github-pages-output.tar.gz is the preserved generated branch, and live-production.tar.gz contains the Netlify responses and HTTP inventory. Retain these outside the deployment directory through cutover. The original source and deployment branch also remain in Git history.

| Previous resource                                                            | Disposition                                                                                                                                                                   |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 55 articles in the live Writing index                                        | Original text and displayed publication dates, grouped by year on /writing/. Canonical dated URLs keep their original suffixless form.                                        |
| Four live Weekly Best-Of entries omitted from the old index                  | Contents and original April and May 2012 addresses preserved. The redesigned index follows the 55-entry public bibliography.                                                  |
| .html and trailing-slash article and project variants                        | Permanent redirects to the corresponding canonical addresses, including the encoded leading space in /2012/06/22/%20burn-out. The clean burn-out aliases also redirect there. |
| /work/food52, /work/not-recipes, /work/cladwell, /work/madtree               | Original case studies, screenshots, captions and historical outbound links. Cladwell uses still previews with links to the original animations.                               |
| /8451/ and /resume/                                                          | Historical work and employment material. The old sample login and résumé contact block are omitted.                                                                           |
| /2012/05/09/html9 and /posts/html9                                           | Original text asset at both addresses.                                                                                                                                        |
| /feed.xml and /feed.json                                                     | Valid static archive feeds. Atom keeps the six original identifiers and publication times. JSON Feed uses stable canonical URLs as identifiers.                               |
| /images/* and legacy icons                                                   | Original paths retained. High-density image paths with an at sign redirect directly to the encoded form. Screenshots and article figures include intrinsic dimensions.        |
| /admin/, its configuration and the Middleman styles, scripts and font assets | Retired with the old presentation and editing surfaces. The new site returns 404 for removed routes.                                                                          |
| Old build-only test paths under /posts/                                      | Absent on the audited live host and still return 404.                                                                                                                         |

Original article links are retained as part of the historical record. The audit found one preexisting broken same-domain link in “This Hit the Nail on the Head,” where the Markdown rendered the Zeldman citation as a relative URL. That malformed path returned 404 on Netlify and still returns 404. Other external destinations may have moved since publication.

## Static routing

Cloudflare serves a flat slug.html file at /slug, and a slug/index.html file at /slug/. The build preserves both conventions. The legacy-routes integration emits dated articles and the four archived projects as flat HTML files. New sections use directory indexes. Custom rules in public/_redirects return direct 301 redirects from former URL variants, avoiding the host’s automatic temporary redirects.

## Verification and rollback

Build with pnpm build and run pnpm test:migration. This exercises Wrangler’s static routing and checks each manifest entry against the built site. Repeat against the deployed HTTPS preview with SITE_TEST_URL set to that origin. Before and after cutover, verify the canonical ryanmerrill.net host and the encoded-space alias, one original project, both feeds, and the custom 404. The www hostname should resolve to the canonical apex without a redirect chain.

Keep the previous Netlify deployment published during verification and record its production deploy ID and the DNS settings before changing web records. If the new site fails validation, roll back the Cloudflare deployment or restore the prior web records and republish the recorded Netlify deploy. Keep all mail records in place. Verify Home, Work, Writing, a dated article and the original feeds after rollback.
