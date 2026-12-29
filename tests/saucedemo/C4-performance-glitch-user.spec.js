
const { test, expect } = require('@playwright/test');
const SauceDemoPage = require('../../src/pages/SauceDemoPage');

test('C4 - Verify performance glitch user login and shopping flow', async ({ page }) => {

    const sauceDemo = new SauceDemoPage(page);

    // Step 1: Navigate to application
    await sauceDemo.navigateToLoginPage();

    // Step 2: Login with performance glitch user
    await sauceDemo.login('performance_glitch_user', 'secret_sauce');

    // Step 3: Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Step 4: Verify inventory page is loaded
    await expect(page.locator('.inventory_item'))
    .toHaveCount(6, { timeout: 20000 });

    // Step 5: Add product to cart
    await sauceDemo.addProductToCart();

    // Step 6: Verify cart badge
    await expect(page.locator('.shopping_cart_badge'))
        .toHaveText('1');

    // Step 7: Open cart
    await sauceDemo.openCart();

    // Step 8: Verify cart item
    await expect(page.locator('.cart_item'))
        .toHaveCount(1);

});
