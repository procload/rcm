# Deployment and rollback

Astro produces the static artifact in `dist/`. Wrangler serves it with Workers Static Assets. The repository carries the HTML routing settings, headers, and explicit migration redirects.

## Preview

The GitHub workflow runs type checks, lint, build, Chromium, Firefox, WebKit, axe, and URL migration checks. For hosted PR previews set the repository variable `CLOUDFLARE_PREVIEWS=true`. Configure the preview GitHub environment with `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_WORKERS_SUBDOMAIN`, and `CLOUDFLARE_API_TOKEN` as a secret. The workflow publishes a separate workers.dev hostname per trusted PR and validates its legacy paths. Remove a PR's preview Worker from Cloudflare after review if it is no longer useful.

The preview build adds a robots meta tag and an `X-Robots-Tag` header. Canonicals point to the production domain. Access policies or a restricted preview host are required for confidential previews. Keep draft and confidential content out of public preview artifacts.

## Production preflight

The November 26, 2026 audit verified the following live configuration. Recheck it immediately before cutover.

- Namecheap is the registrar. The authoritative delegation is `dns1.p05.nsone.net` through `dns4.p05.nsone.net`, with no DNSSEC DS record at the registry. The zone publishes Google mail exchangers.
- Netlify serves `https://ryanmerrill.net`. Its `www` HTTPS endpoint returns a 301 to the apex with the path and query intact, including the encoded-space archive route. The legacy GitHub Pages site still points at the `gh-pages` branch, while public DNS serves Netlify.
- The `procload/rcm` default branch is `master`. Its only GitHub environment was `github-pages`, and no Actions workflows were registered. The release workflow must land on `master` before it can be dispatched.
- The Cloudflare account that serves the review preview had no `ryanmerrill` Worker. The separate preview answered over HTTPS and sent `X-Robots-Tag: noindex, nofollow`.

## First production cutover

1. Approve the preview and its launch content. Recheck the Spellbooks Lab destination. It returned 503 during the audit and loaded on December 6, 2026. Verify the mail link and the journal destination.
2. Record the current Netlify production deploy ID and the site’s Netlify hostname. Export the original DNS zone from the provider dashboard and store it securely outside this repository. Use the dashboard export as the source for the complete zone and its managed aliases.
3. Prepare the Cloudflare zone while Netlify still serves the site. Recreate the existing Netlify web routes as DNS-only records using the targets shown in Netlify’s external DNS instructions for this site. On December 6, 2026, Netlify’s documented address `75.2.60.5` served the live site for the apex and the redirect for `www`. Copy and compare the existing mail, verification, and other records before changing delegation at Namecheap. Once the Cloudflare zone is active, verify that the original site, its `www` redirect, and the mail records still resolve as expected.
4. Land the reviewed commit on `master` and configure the `production` GitHub environment with an authorized Cloudflare account ID and API token. Use `pnpm run deploy` on that commit to bootstrap the first `ryanmerrill` Worker. Plain `pnpm deploy` is a built-in pnpm command and does not run the script. The workflow’s smoke test needs a live custom domain, so this first deployment uses the same Wrangler command before invoking the workflow.
5. Attach `ryanmerrill.net` as a custom domain for the Worker, replacing the staged Netlify web record as required. Set up the proxied `www` hostname and an HTTPS 301 redirect to the apex that retains its path and query. Keep the Netlify project, DNS zone, and deployment available during verification. Confirm certificate readiness.
6. Verify HTTPS, canonical URLs, sitemap, feeds, security headers, primary navigation, and the custom 404. Repeat the migration suite with `SITE_TEST_URL=https://ryanmerrill.net pnpm test:migration`. Verify that `https://www.ryanmerrill.net/2012/06/22/%20burn-out?ref=cutover` redirects directly to the same path and query at the HTTPS apex. Verify that mail and verification records still match the export. Record the reviewed commit and deployed Worker version.

Every merge to `master` releases automatically. The `Personal site` workflow runs the checks, deploys through Wrangler, and validates the live migration manifest. A release that fails its checks does not deploy. To redeploy `master` without a new merge, dispatch the workflow on `master` with the release input enabled.

## Rollback

- If a later Worker release fails, run `pnpm exec wrangler rollback VERSION_ID --name ryanmerrill` with the recorded last good version. If that version is no longer retained, revert the failed release on `master` and dispatch the workflow on the reviewed revert commit.
- If the first Worker cutover fails after the Cloudflare zone is active, remove the Worker custom domain, disable the Cloudflare `www` redirect, and restore the staged DNS-only Netlify web records for the apex and `www`. Confirm that Netlify is still serving the saved deployment and the HTTPS redirect. Keep the imported mail and verification records intact.
- If the delegation change itself fails, restore the original four nameservers at Namecheap using the saved delegation and leave the previous zone in place. Recheck DNS and the site from more than one resolver as delegation propagates.

After any rollback, rerun the public URL checks and compare the results with the migration inventory.

- [Cloudflare HTML routing](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/)
- [Cloudflare full DNS setup](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)
- [Cloudflare Workers custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- [Cloudflare www redirect rule](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/)
- [Cloudflare Workers rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
- [Netlify DNS records](https://docs.netlify.com/manage/domains/manage-domains/manage-dns-records/)
- [Netlify external DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)
