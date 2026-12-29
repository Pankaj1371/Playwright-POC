
const { test, expect } = require('@playwright/test');
const SauceDemoPage = require('../../src/pages/SauceDemoPage');

test('C2 - Verify locked out user cannot login', async ({ page }) => {

    const sauceDemo = new SauceDemoPage(page);

    // Step 1: Navigate to application
    await sauceDemo.navigateToLoginPage();

    // Step 2: Login with locked out user credentials
    await sauceDemo.login('locked_out_user', 'secret_sauce');

    // Step 3: Verify user remains on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // Step 4: Verify error message
    await expect(page.locator('[data-test="error"]'))
        .toContainText('Sorry, this user has been locked out.');

});
