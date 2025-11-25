// @ts-check
import { devices } from '@playwright/test';

const config = {
  testDir: './tests',
  retries: 1,
  /* Maximum time one test can run for. */
  timeout: 40 * 1000,
  expect: {
  
    timeout: 5000
  },
  
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    viewport: { width: 1520, height: 960 },
    browserName : 'chromium',
    headless : true,
    screenshot : 'on',
    trace : 'retain-on-failure' //off,on or retain-on-failure -> trace only for failed TCs
  },
};

export default config;
