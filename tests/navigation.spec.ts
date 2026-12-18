import { expect, test } from '@playwright/test';
import { draftProjectPaths } from './project-paths';
import { article, missing } from './routes';
import { site } from '../src/data/site';

test('desktop navigation connects the primary sections and projects', async ({
  page,
  browserName,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  expect((await page.goto('/'))?.status()).toBe(200);
  await expect(page).toHaveTitle(/Ryan Merrill/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'I design and build developer tools.',
  );
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();

  const primary = page.getByRole('navigation', {
    name: 'Primary',
    exact: true,
  });
  for (const [name, url] of [
    ['Practice', '/practice/'],
    ['Writing', '/writing/'],
    ['Collaborate', '/collaborate/'],
    ['Work', '/work/'],
  ]) {
    await primary.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${url}$`));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(
      primary.getByRole('link', { name, exact: true }),
    ).toHaveAttribute('aria-current', 'page');
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
  }
  await page
    .getByRole('link', { name: /Spellbooks Learn/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/work\/spellbooks-learn\/$/);
  await expect(
    page.getByRole('img', { name: /Spellbooks Learn composer/ }),
  ).toHaveAttribute('fetchpriority', 'high');
  await expect(
    page.getByRole('link', { name: /Why I started Spellbooks/ }),
  ).toHaveAttribute('href', site.links.whySpellbooks);
  expect(errors).toEqual([]);
});

test('Selected decisions links to the four project explanations in reading order', async ({
  page,
  browserName,
}) => {
  const examples = [
    ['enterprise-ai-platform', 'Kroger’s AI Portal', 'Access denied'],
    [
      'microsoft-fabric-design-systems',
      'prototyping Angular wrappers',
      'ControlValueAccessor',
    ],
    ['spellbooks-learn', 'Typing cancels the idea request', 'Undo refinement'],
    ['waylon', 'A tap brings up the weather', 'The other asks for a hint'],
  ];
  await page.goto('/');
  const decisions = page.getByRole('region', { name: 'Selected decisions' });
  const links = decisions.getByRole('link');
  const background = page.getByRole('complementary', {
    name: 'Professional background',
  });
  await expect(links).toHaveCount(examples.length);
  await expect(page.locator('main > section').nth(1)).toHaveAccessibleName(
    'Selected decisions',
  );

  for (const [index, [slug, ...evidence]] of examples.entries()) {
    const path = `/work/${slug}/`;
    const link = links.nth(index);
    await expect(link).toHaveAttribute('href', path);
    const previous = index
      ? links.nth(index - 1)
      : background.getByRole('link').last();
    await previous.focus();
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(path);
    for (const excerpt of evidence) {
      await expect(page.locator('main article')).toContainText(excerpt);
    }
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new URL(path, site.url).href,
    );
    await page.goBack();
  }
});

test('the mobile menu opens, closes on Escape, restores focus and navigates', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const open = page.getByRole('button', { name: 'Menu' });
  const menu = page.getByRole('dialog', { name: 'Site menu' });
  await open.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toBeVisible();
  await expect(menu.getByRole('button', { name: 'Close' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(open).toBeFocused();
  await open.click();
  await menu.getByRole('link', { name: 'Writing' }).click();
  await expect(page).toHaveURL(/\/writing\/$/);
});

test('Work filters and restores the unclassified archive', async ({ page }) => {
  await page.goto('/work/');
  const rows = page.locator('[data-project-classes]:visible');
  await expect(rows).toHaveCount(7);
  const ai = page.getByRole('button', { name: /Applied AI engineering/i });
  await ai.click();
  await expect(ai).toHaveAttribute('aria-pressed', 'true');
  await expect(rows).toHaveCount(4);
  await expect(page.getByRole('status')).toContainText('Showing 4 of 7');
  await expect(page.locator('[data-project-featured]')).toBeHidden();
  await expect(
    page.getByRole('link', { name: 'Food52', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: /All work/ }).click();
  await expect(rows).toHaveCount(7);
  await expect(page.locator('[data-project-featured]')).toBeVisible();
});

test.describe('without client JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('content, collaboration, external properties and the Work index are usable', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.getByRole('link', { name: /Write to/ })).toHaveAttribute(
      'href',
      `mailto:${site.email}`,
    );
    const work = page.getByRole('region', { name: 'Selected work' });
    await expect(
      work.getByRole('link', { name: 'Spellbooks Lab' }),
    ).toHaveAttribute('href', site.links.lab);
    await expect(
      work.getByRole('link', { name: 'The Grimoire' }),
    ).toHaveAttribute('href', site.links.grimoire);
    await expect(
      work.getByRole('link', { name: 'earlier articles' }),
    ).toHaveAttribute('href', '/writing/');
    await expect(work.getByRole('table').getByRole('link')).toHaveCount(7);
    await expect(
      page
        .getByRole('region', { name: 'Selected decisions' })
        .getByRole('link'),
    ).toHaveCount(4);
    const menu = page.getByRole('dialog', { name: 'Site menu' });
    await page.getByRole('button', { name: 'Menu' }).click();
    await menu.getByRole('link', { name: 'Work', exact: true }).click();
    await expect(page.locator('[data-project-classes]:visible')).toHaveCount(7);
    await expect(page.getByRole('button', { name: /All work/ })).toBeHidden();
    expect((await page.goto(article))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      /One-direction Margins/i,
    );
  });
});

test('unknown URLs return the custom 404 and draft routes are excluded', async ({
  page,
  request,
}) => {
  expect((await page.goto(missing))?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Page not found.',
  );
  const sitemap = await request.get('/sitemap-0.xml');
  expect(sitemap.ok()).toBeTruthy();
  for (const path of await draftProjectPaths()) {
    expect((await request.get(path)).status()).toBe(404);
    expect(await sitemap.text()).not.toContain(path);
  }
});

test('each collaboration field has a dedicated offer and working evidence links', async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/collaborate/');
  const offers = await page
    .locator('#fields article h3 a')
    .evaluateAll((links) =>
      links.map((link) => ({
        href: link.getAttribute('href') ?? '',
        title: link.textContent?.trim() ?? '',
      })),
    );
  expect(offers).toHaveLength(5);
  expect(new Set(offers.map(({ href }) => href)).size).toBe(5);

  for (const { href, title } of offers) {
    await page
      .locator('#fields article h3')
      .getByRole('link', { name: title, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect(
      page.getByRole('heading', { name: title, level: 1 }),
    ).toBeVisible();
    await page.getByRole('link', { name: 'See a typical engagement' }).click();
    await expect(page).toHaveURL(/#engagement$/);
    await expect(
      page.getByRole('heading', { name: 'You leave with' }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: /^Write to / }),
    ).toHaveAttribute('href', /^mailto:[^?]+\?subject=.+/);
    const examples = await page
      .getByRole('region', { name: 'From my work' })
      .getByRole('link')
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute('href') ?? ''),
      );
    expect(examples).toHaveLength(2);
    const local = examples.filter((example) => example.startsWith('/'));
    expect(local.length).toBeGreaterThan(0);
    for (const example of local) {
      expect(example).toMatch(/^\/work\//);
      expect((await request.get(example)).ok()).toBe(true);
    }
    await page.getByRole('link', { name: 'All fields' }).click();
    await expect(page).toHaveURL(/\/collaborate\/#fields$/);
  }
});
