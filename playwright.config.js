// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only to save time and resources */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI if needed, otherwise undefined uses default. */
  workers: process.env.CI ? 1 : undefined,
  /* Professional HTML reporting */
  reporter: 'html',

  use: {
    /* Base URL allows you to use relative paths like await page.goto('/') */
    baseURL: 'https://www.saucedemo.com',
    
    /* Collect trace and screenshots for debugging */
    trace: 'on-first-retry', // Saves traces only when a test fails and retries
    screenshot: 'only-on-failure',
    video: 'retain-on-failure', // Bonus: keeps video record if the test fails
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    /* You can uncomment these when you want to test cross-browser compatibility */
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
  ],
});