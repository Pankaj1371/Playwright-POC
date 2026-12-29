
const { test, expect } = require('@playwright/test');
const SauceDemoPage = require('../../src/pages/SauceDemoPage');

test('C3 - Identify UI issues with problem user', async ({ page }) => {

    const sauceDemo = new SauceDemoPage(page);

    // Step 1: Navigate to application
    await sauceDemo.navigateToLoginPage();

    // Step 2: Login with problem user
    await sauceDemo.login('problem_user', 'secret_sauce');

    // Step 3: Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Step 4: Verify product list is displayed
    await expect(page.locator('.inventory_item'))
        .toHaveCount(6);

    // Step 5: Check product images for broken image sources
    const images = page.locator('.inventory_item_img img');
    const imageCount = await images.count();

    for (let i = 0; i < imageCount; i++) {
        const image = images.nth(i);

        const imageLoaded = await image.evaluate(img =>
            img.complete && img.naturalWidth > 0
        );

        console.log(`Product image ${i + 1} loaded: ${imageLoaded}`);
    }

    // Step 6: Verify add-to-cart functionality
    await sauceDemo.addProductToCart();

    await expect(page.locator('.shopping_cart_badge'))
        .toHaveText('1');

    // Step 7: Open cart
    await sauceDemo.openCart();

    // Step 8: Verify cart item is displayed
    await expect(page.locator('.cart_item'))
        .toHaveCount(1);

});
