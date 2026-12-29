
const { test, expect } = require('@playwright/test');
const SauceDemoPage = require('../../src/pages/SauceDemoPage');

test('C1 - Standard user completes checkout successfully', async ({ page }) => {

    const sauceDemo = new SauceDemoPage(page);

    // Step 1: Navigate to application
    await sauceDemo.navigateToLoginPage();

    // Step 2: Login with standard user
    await sauceDemo.login('standard_user', 'secret_sauce');

    // Step 3: Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Step 4: Add product to cart
    await sauceDemo.addProductToCart();

    // Step 5: Open shopping cart
    await sauceDemo.openCart();

    // Step 6: Verify product is added
    await expect(page.locator('.cart_item')).toHaveCount(1);

    // Step 7: Proceed to checkout
    await sauceDemo.proceedToCheckout();

    // Step 8: Verify checkout information page
    await expect(page).toHaveURL(/checkout-step-one.html/);

    // Step 9: Fill checkout information
    await sauceDemo.fillCheckoutInformation(
        'Pankaj',
        'Kumar',
        '160055'
    );

    // Step 10: Verify checkout overview page
    await expect(page).toHaveURL(/checkout-step-two.html/);

    // Step 11: Verify product is available in overview
    await expect(page.locator('.cart_item')).toHaveCount(1);

    // Step 12: Finish the order
    await sauceDemo.finishOrder();

    // Step 13: Verify successful order confirmation
    await expect(page).toHaveURL(/checkout-complete.html/);
    await expect(sauceDemo.completeHeader).toHaveText(
        'Thank you for your order!'
    );
});
