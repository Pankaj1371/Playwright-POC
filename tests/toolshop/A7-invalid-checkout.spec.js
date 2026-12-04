
const { test, expect } = require('../../src/fixtures/test-fixtures');
const { AuthAPI } = require('../../src/api/AuthAPI');
const { TestData } = require('../../src/data/test-data');

test.describe('A7 - Invalid Checkout', () => {

    test('A7 - Verify checkout validation when House Number is missing', async ({
        page,
        request,
        productPage,
        cartPage,
        loginPage
    }) => {

        // Step 1: Generate a fresh customer
        const user = TestData.generateUser();
        const authAPI = new AuthAPI(request);

        const registrationResponse = await authAPI.registerUser({
            first_name: user.firstName,
            last_name: user.lastName,
            email: user.email,
            password: user.password
        });

        expect(registrationResponse.status()).toBe(201);

        // Step 2: Open Toolshop
        await productPage.navigateToProductsPage();

        // Step 3: Add Hammer
        await productPage.searchProduct('Hammer');
        await productPage.openProduct('Hammer');
        await productPage.addProductToCart();

        // Step 4: Add Pliers
        await productPage.navigateToProductsPage();
        await productPage.searchProduct('Pliers');
        await productPage.openProduct('Pliers');
        await productPage.addProductToCart();

        // Step 5: Open cart
        await cartPage.openCart();

        await expect(cartPage.cartTable).toBeVisible();

        // Step 6: Proceed from cart
        await cartPage.proceedFromCart();

        // Step 7: Login using the newly registered customer
        await expect(loginPage.loginHeading).toBeVisible();

        await loginPage.login(user.email, user.password);

        // Step 8: Proceed to billing address
        await expect(cartPage.proceedAfterLoginButton).toBeVisible();

        await cartPage.proceedAfterLogin();

        // Step 9: Verify Billing Address page
        const billingHeading = page.getByRole('heading', {
            name: 'Billing Address',
            exact: true
        });

        const paymentHeading = page.getByRole('heading', {
            name: 'Payment',
            exact: true
        });

        await expect(billingHeading).toBeVisible();

        // Step 10: Fill address without House Number
        await cartPage.fillBillingAddressWithoutHouseNumber();

        // Step 11: Verify House Number is empty
        await expect(cartPage.houseNumberInput).toHaveValue('');

        // Step 12: Verify Proceed button is disabled
        await expect(cartPage.proceedFromBillingButton).toBeDisabled();

        // Step 13: Enter House Number
        await cartPage.houseNumberInput.fill('42');

        await expect(cartPage.houseNumberInput).toHaveValue('42');

        // Step 14: Verify Proceed button is enabled
        await expect(cartPage.proceedFromBillingButton).toBeEnabled();

        // Step 15: Proceed to Payment
        await cartPage.proceedFromBilling();

        // Step 16: Verify Payment page
        await expect(paymentHeading).toBeVisible();

        console.log('Customer email:', user.email);
        console.log('A7: Missing House Number validation verified.');
        console.log('A7: Checkout proceeded after entering House Number.');

    });

});
