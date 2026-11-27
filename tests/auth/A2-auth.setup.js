
const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

const authFile = path.join(
    __dirname,
    '../../playwright/.auth/user.json'
);

test('Authenticate customer and save session', async ({ page }) => {

    // Check that credentials are available
    if (!process.env.TOOLSHOP_EMAIL ||
        !process.env.TOOLSHOP_PASSWORD) {
        throw new Error('Toolshop credentials are missing from .env');
    }

    // Navigate to login page
    await page.goto('/auth/login');

    // Enter login credentials
    await page.getByPlaceholder('Your email').fill(
        process.env.TOOLSHOP_EMAIL
    );

    await page.getByPlaceholder('Your password').fill(
        process.env.TOOLSHOP_PASSWORD
    );

    // Click Login
    await page.getByRole('button', {
        name: 'Login',
        exact: true
    }).click();

    // Verify successful login
    await expect(page).not.toHaveURL(/\/auth\/login/);

    // Create authentication directory
    fs.mkdirSync(path.dirname(authFile), {
        recursive: true
    });

    // Save browser authentication state
    await page.context().storageState({
        path: authFile
    });

});
