import { expect, test } from '@playwright/test';
import { visualRoutes } from './routes';

for (const [name, path] of visualRoutes) {
  if (name === 'about') continue; // The About alias renders the Practice baseline.
  for (const [view, width, height] of [
    ['desktop', 1440, 1024],
    ['mobile', 390, 844],
  ] as const) {
    test(`${name} on ${view}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (const image of document.images) image.loading = 'eager';
        await Promise.allSettled(
          Array.from(document.images, (image) => image.decode()),
        );
      });
      await expect(page).toHaveScreenshot(`${name}-${view}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0.001,
      });
    });
  }
}

test('mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await expect(page).toHaveScreenshot('menu-mobile.png');
});
