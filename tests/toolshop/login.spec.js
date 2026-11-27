
const { test, expect } = require('../../src/fixtures/test-fixtures');

test('Verify Toolshop login page', async ({ loginPage, page }) => {

    await loginPage.navigateToLoginPage();

    await expect(loginPage.loginHeading).toBeVisible();

    await expect(loginPage.emailInput).toBeVisible();

    await expect(loginPage.passwordInput).toBeVisible();

    await expect(loginPage.loginButton).toBeVisible();

    await expect(loginPage.registerLink).toBeVisible();

});
