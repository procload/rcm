import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { capabilities } from '../src/data/capabilities';
import { serviceUrl } from '../src/data/service-offers';
import { visualRoutes } from './routes';

const widths = [320, 375, 390, 768, 1024, 1280, 1440];

const accessibilityRoutes = [
  ...visualRoutes,
  ...capabilities.map(({ title, id }) => [title, serviceUrl(id)] as const),
];

for (const [name, path] of accessibilityRoutes) {
  test(`${name} meets automated WCAG checks and reflows`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);

    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow, `${path} overflows the ${width}px viewport`).toBe(false);
    }

    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(violations).toEqual([]);
    }
  });
}

test('the open mobile menu meets automated WCAG checks', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(violations).toEqual([]);
});
