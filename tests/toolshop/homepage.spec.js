
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/HomePage');

test('Verify Toolshop homepage', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigateToHomePage();

    await expect(page).toHaveTitle(/Practice Software Testing/i);

    await expect(homePage.homePageHeading).toBeVisible();

});
