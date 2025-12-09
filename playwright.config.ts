import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  // globalTimeout: 360000000 , //default 'globalTimeout' is 0, If we want to run our execution only for 1hr, then give 60min*60sec*1000ms
  timeout: 40*1000, //This is the timeOut applicable to individual tests in the entire suit which are executing. the default value for this timeOut is 30sec.
                    //If we want to increase, we can give as above.

  //globalSetup: './globalsetup', //--> This directly calls globalsetup.ts file. (we can give like this also -> globalSetUp: require.resolve('./globalsetup.ts'))
  //globalTeardown: './globalteardown.ts', //--> This directly calls globalteardown.ts file. (we can give like this also -> globalSetUp: require.resolve('./globalteardown.ts'))
  //testMatch:['tests/tf1.spec.ts'], // './' is not given before test, becoz since this config file is in same path as tests
  //testIgnore: ['tests/tf2.spec.ts'],
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 3 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    headless: false,
    //navigationTimeout: 30000, // Navigation through diff. URLs timeout
    actionTimeout: 40000, // setting a global timeout for individual actions to be performed as part of Auto-Waiting
    video : 'on',
    // video : 'retain-on-failure'
    // screenshot : 'on'
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'setupProject', // This setupProject is used for setup at Project level to run firstly
      use: { ...devices['Desktop Chrome'] },
      testMatch: ['tests/setupProject.spec.ts'],
      
    },
    {
      name: 'teardownProject', // This teardownroject is used for teardown at Project level to run lastly
      use: { ...devices['Desktop Chrome'] },
      testMatch: ['tests/teardownProject.spec.ts']
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setupProject'], // Above setupProject will run firstly before our required Project
       teardown: 'teardownProject', // teardown is not given as an Object & runs after our required project ran
    },
    {
      name: 'chrome',
      use: { ...devices['Desktop Chrome'],
        baseURL : "https://udemy.com",
       },
       testMatch: ['tests/screenshots.spec.ts']
        
    },
    /*
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    }, */

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
