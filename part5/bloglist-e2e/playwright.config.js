// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Configuration for the end-to-end tests of the blog list application
 * (exercises 5.17-5.23 and 5.28).
 *
 * Both systems under test are started automatically by Playwright:
 *  - the backend of part4 plus the /api/testing/reset endpoint on port 3001
 *  - the Vite development server of the frontend on port 5173
 */
export default defineConfig({
  testDir: './tests',
  // shorter waiting times and sequential execution: the tests share one
  // database, so parallel execution would break them
  timeout: 15000,
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'http://localhost:5173',
    /* Collect trace when retrying the failed test. */
    trace: 'on-first-retry',
  },

  // only chromium is used while developing, the other engines can be
  // enabled here if the host supports them
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  /* Start the backend and the frontend before running the tests */
  webServer: [
    {
      command: 'node server.js',
      url: 'http://localhost:3001/api/blogs',
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
    },
    {
      command: 'npm run dev',
      cwd: '../bloglist-frontend',
      url: 'http://localhost:5173',
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
    },
  ],
});
