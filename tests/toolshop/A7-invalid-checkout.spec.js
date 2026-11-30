
const { test, expect } = require('../../src/fixtures/test-fixtures');

test.describe('A7 - Invalid Checkout', () => {

    test('A7 - Verify checkout validation when House Number is missing', async ({
        page,
        productPage,
        cartPage,
        loginPage
    }) => {

        // Step 1: Open Toolshop
        await productPage.navigateToProductsPage();

        // Step 2: Add Hammer
        await productPage.searchProduct('Hammer');
        await productPage.openProduct('Hammer');
        await productPage.addProductToCart();

        // Step 3: Add Pliers
        await productPage.navigateToProductsPage();
        await productPage.searchProduct('Pliers');
        await productPage.openProduct('Pliers');
        await productPage.addProductToCart();

        // Step 4: Open cart
        await cartPage.openCart();

        // Step 5: Proceed from cart
        await cartPage.proceedFromCart();

        // Step 6: Login if required
        if (await loginPage.loginHeading.isVisible().catch(() => false)) {
            await loginPage.login(
                process.env.TOOLSHOP_EMAIL,
                process.env.TOOLSHOP_PASSWORD
            );
        }

        // Step 7: Proceed to billing address
        await expect(cartPage.proceedAfterLoginButton).toBeVisible();
        await cartPage.proceedAfterLogin();

        // Step 8: Verify Billing Address page
        const billingHeading = page.getByRole('heading', {
            name: 'Billing Address',
            exact: true
        });

        const paymentHeading = page.getByRole('heading', {
            name: 'Payment',
            exact: true
        });

        await expect(billingHeading).toBeVisible();

        // Step 9: Fill address without House Number
        await cartPage.fillBillingAddressWithoutHouseNumber();

        // Verify House Number is empty
await expect(cartPage.houseNumberInput).toHaveValue('');

// Verify Proceed button is disabled
await expect(cartPage.proceedFromBillingButton).toBeDisabled();

// Enter House Number
await cartPage.houseNumberInput.fill('42');

// Verify House Number value
await expect(cartPage.houseNumberInput).toHaveValue('42');

// Verify Proceed button is enabled
await expect(cartPage.proceedFromBillingButton).toBeEnabled();

// Proceed to Payment
await cartPage.proceedFromBilling();

// Verify Payment page
await expect(paymentHeading).toBeVisible();

        console.log('A7: Missing House Number validation verified.');
        console.log('A7: Checkout proceeded after entering House Number.');

    });

});
