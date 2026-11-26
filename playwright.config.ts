import { defineConfig } from '@playwright/test';

const local = 'http://127.0.0.1:4173';
const baseURL = process.env.SITE_TEST_URL ?? local;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 4,
  reporter: 'list',
  use: { baseURL, trace: 'retain-on-failure' },
  webServer: process.env.SITE_TEST_URL
    ? undefined
    : {
        command: 'pnpm exec wrangler dev --ip 127.0.0.1 --port 4173',
        url: local,
        reuseExistingServer: !process.env.CI,
        env: { WRANGLER_SEND_METRICS: 'false' },
      },
  projects: [
    { name: 'chromium', testMatch: /navigation\.spec\.ts/ },
    {
      name: 'firefox',
      testMatch: /navigation\.spec\.ts/,
      use: { browserName: 'firefox' },
    },
    {
      name: 'webkit',
      testMatch: /navigation\.spec\.ts/,
      use: { browserName: 'webkit' },
    },
    { name: 'accessibility', testMatch: /accessibility\.spec\.ts/ },
    { name: 'migration', testMatch: /migration\.spec\.ts/ },
    { name: 'visual', testMatch: /visual\.spec\.ts/ },
  ],
});
