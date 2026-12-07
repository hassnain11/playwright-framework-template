import { defineConfig, devices } from '@playwright/test';
import { ENV } from './src/config/environment';
import { getBrowser } from './src/config/browser.config';

/**
 * Playwright configuration.
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,

  timeout: ENV.TIMEOUT,
  expect: {
    timeout: ENV.EXPECT_TIMEOUT,
  },

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['allure-playwright', { outputFolder: 'allure-results', detail: true, suiteTitle: true }],
  ],

  use: {
    baseURL: ENV.BASE_URL,
    headless: ENV.HEADLESS,
    actionTimeout: ENV.ACTION_TIMEOUT,
    navigationTimeout: ENV.NAVIGATION_TIMEOUT,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',

    viewport: { width: 1440, height: 900 },
    ignoreHTTPSErrors: true,
    acceptDownloads: true,
  },

  projects: [
    {
      name: ENV.BROWSER,
      use: {
        ...devices[getBrowser(ENV.BROWSER).deviceName],
      },
    },
  ],
});
