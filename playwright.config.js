
const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();

module.exports = defineConfig({

    // Location of test files
    testDir: './tests',

    // Run independent tests in parallel
    fullyParallel: true,

    // Prevent accidental test.only in CI
    forbidOnly: !!process.env.CI,

    // Retry failed tests in CI
    retries: process.env.CI ? 1 : 0,

    // Configure workers
    workers: process.env.CI ? 2 : undefined,

    // Test reporters
    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    // Global test settings
    use: {

        // Application URL
        baseURL: process.env.TOOLSHOP_URL ||
            'https://practicesoftwaretesting.com',

        // Capture screenshot on failure
        screenshot: 'only-on-failure',

        // Record trace on retry
        trace: 'on-first-retry',

        // Record video on failure
        video: 'retain-on-failure'

    },

    // Browser and authentication projects
    projects: [

        // Authentication setup project
        {
            name: 'setup',

            testMatch: '**/auth.setup.js'
        },

        // Chromium browser project
        {
            name: 'chromium',

            testIgnore: [
                '**/auth/**',
                '**/customer/**'
            ],

            use: {
                ...devices['Desktop Chrome']
            }
        },

        // Firefox browser project
        {
            name: 'firefox',

            testIgnore: [
                '**/auth/**',
                '**/customer/**'
            ],

            use: {
                ...devices['Desktop Firefox']
            }
        },

        // Authenticated customer project
        {
            name: 'customer-chromium',

            dependencies: ['setup'],

            testMatch: '**/customer/**/*.spec.js',

            use: {
                ...devices['Desktop Chrome'],

                storageState: 'playwright/.auth/user.json'
            }
        }

    ]

});
