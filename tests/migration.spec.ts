import { expect, test } from '@playwright/test';
import manifest from '../docs/migration-manifest.json' with { type: 'json' };

const canonicalOrigin = 'https://ryanmerrill.net';

for (const [name, routes] of [
  ['public pages and assets', manifest.filter(({ status }) => status === 200)],
  ['permanent aliases', manifest.filter(({ status }) => status === 301)],
  [
    'retired CMS and unavailable paths',
    manifest.filter(({ status }) => status === 404),
  ],
] as const) {
  test(`legacy migration preserves the expected ${name}`, async ({
    request,
    baseURL,
  }) => {
    const batches = Array.from(
      { length: Math.ceil(routes.length / 12) },
      (_, index) => routes.slice(index * 12, (index + 1) * 12),
    );
    for (const batch of batches) {
      await Promise.all(
        batch.map(async ({ path, status, destination, title, contentType }) => {
          const response = await request.get(path, { maxRedirects: 0 });
          expect.soft(response.status(), path).toBe(status);
          if (destination) {
            const location = response.headers().location;
            expect
              .soft(location && new URL(location, baseURL).pathname, path)
              .toBe(destination);
            const target = await request.get(destination, { maxRedirects: 0 });
            expect
              .soft(target.status(), `direct destination for ${path}`)
              .toBe(200);
          }
          if (contentType) {
            expect
              .soft(response.headers()['content-type'], path)
              .toContain(contentType);
          }
          if (title) {
            const html = await response.text();
            const htmlTitle = title
              .replaceAll('&', '&amp;')
              .replaceAll('"', '&quot;');
            expect.soft(html, path).toContain(htmlTitle);
            expect
              .soft(html, path)
              .toContain(`href="${canonicalOrigin}${path}"`);
          }
        }),
      );
    }
  });
}

test('restores the original case, illustrations, and archive feeds', async ({
  request,
  page,
}) => {
  const article = await request.get('/2012/06/21/one-direction-margins');
  const html = await article.text();
  expect(html).toContain('Which is opposed to how I normally write my margins');
  expect(html).toContain('Listing 1');

  const images = await request.get('/2016/02/25/launchscreen');
  expect(await images.text()).toContain('/images/2016/02/25/launch_adding.png');

  await page.goto('/2012/05/14/best-of');
  const roundups = page.locator('.archive-prose > ol');
  await expect(roundups).toHaveCount(1);
  await expect(roundups.locator(':scope > li')).toHaveCount(4);

  const atom = await request.get('/feed.xml');
  const xml = await atom.text();
  expect(xml).toContain(
    '<id>http://ryanmerrill.net/2021/02/23/guilty-as-charged.html</id>',
  );
  expect(xml).toContain('<content type="html">&lt;blockquote&gt;');

  const json = await request.get('/feed.json');
  const feed = await json.json();
  expect(feed.items).toHaveLength(55);
  expect(feed.items[0].content_html).toContain('<blockquote>');
});
