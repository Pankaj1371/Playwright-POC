
const { test, expect } = require('../../src/fixtures/test-fixtures');

test.describe('A6 - Complete Checkout', () => {

    test('A6 - Add products, complete billing and confirm checkout', async ({
        page,
        productPage,
        cartPage,
        loginPage
    }) => {

        const hammer = 'Claw Hammer with Shock Reduction Grip';
        const pliers = 'Combination Pliers';

        // Step 1: Open Toolshop
        await productPage.navigateToProductsPage();

        // Step 2: Search and open Hammer
        await productPage.searchProduct('Hammer');
        await productPage.openProduct('Hammer');

        // Step 3: Add Hammer to cart
        await productPage.addProductToCart();

        // Step 4: Verify cart count
        await expect.poll(async () => {
            return await productPage.getCartCount();
        }).toBe(1);

        // Step 5: Return to products page
        await productPage.navigateToProductsPage();

        // Step 6: Search and open Pliers
        await productPage.searchProduct('Pliers');
        await productPage.openProduct('Pliers');

        // Step 7: Add Pliers to cart
        await productPage.addProductToCart();

        // Step 8: Verify cart count
        await expect.poll(async () => {
            return await productPage.getCartCount();
        }).toBe(2);

        // Step 9: Open cart
        await cartPage.openCart();

        // Step 10: Verify cart and products
        await expect(cartPage.cartTable).toBeVisible();

        const productNames = await cartPage.getCartProductNames();

        expect(productNames).toContain(hammer);
        expect(productNames).toContain(pliers);

        // Step 11: Proceed from cart
        await cartPage.proceedFromCart();

        // Step 12: Login if login screen is displayed
        if (await loginPage.loginHeading.isVisible().catch(() => false)) {

            const email = process.env.TOOLSHOP_EMAIL;
            const password = process.env.TOOLSHOP_PASSWORD;

            expect(email, 'TOOLSHOP_EMAIL is missing from .env').toBeTruthy();
            expect(password, 'TOOLSHOP_PASSWORD is missing from .env').toBeTruthy();

            await loginPage.login(email, password);
        }

        // Step 13: Proceed to billing address
        await expect(cartPage.proceedAfterLoginButton).toBeVisible();
        await cartPage.proceedAfterLogin();

        // Step 14: Fill billing address
        await expect(cartPage.countrySelect).toBeVisible();
        await cartPage.fillBillingAddress();

        // Step 15: Proceed to payment
        await cartPage.proceedFromBilling();

        // Step 16: Select bank transfer
        await expect(cartPage.paymentMethodSelect).toBeVisible();
        await cartPage.selectBankTransfer();

        // Step 17: Enter dummy payment details
        await cartPage.fillBankTransferDetails();

        // Step 18: Check payment details
await cartPage.checkPayment();

// Step 19: Verify payment success
await expect(cartPage.paymentSuccessMessage).toBeVisible();

// Step 20: Confirm checkout
await cartPage.confirmCheckout();

        console.log('Products checked out:', productNames);
        console.log('Payment success message verified.');
        console.log('Checkout confirmation button clicked.');

    });

});
