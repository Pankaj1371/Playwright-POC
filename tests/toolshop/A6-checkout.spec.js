
const { test, expect } = require('../../src/fixtures/test-fixtures');
const { AuthAPI } = require('../../src/api/AuthAPI');
const { TestData } = require('../../src/data/test-data');

test.describe('A6 - Complete Checkout', () => {

    test('A6 - Add products, complete billing and confirm checkout', async ({
        page,
        request,
        productPage,
        cartPage,
        loginPage
    }) => {

        const hammer = 'Claw Hammer with Shock Reduction Grip';
        const pliers = 'Combination Pliers';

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

        // Step 3: Search and open Hammer
        await productPage.searchProduct('Hammer');
        await productPage.openProduct('Hammer');

        // Step 4: Add Hammer to cart
        await productPage.addProductToCart();

        await expect.poll(async () => {
            return await productPage.getCartCount();
        }).toBe(1);

        // Step 5: Search and open Pliers
        await productPage.navigateToProductsPage();
        await productPage.searchProduct('Pliers');
        await productPage.openProduct('Pliers');

        // Step 6: Add Pliers to cart
        await productPage.addProductToCart();

        await expect.poll(async () => {
            return await productPage.getCartCount();
        }).toBe(2);

        // Step 7: Open cart
        await cartPage.openCart();

        await expect(cartPage.cartTable).toBeVisible();

        const productNames = await cartPage.getCartProductNames();

        expect(productNames).toContain(hammer);
        expect(productNames).toContain(pliers);

        // Step 8: Proceed from cart
        await cartPage.proceedFromCart();

        // Step 9: Login using the newly registered customer
        await expect(loginPage.loginHeading).toBeVisible();

        await loginPage.login(user.email, user.password);

        // Step 10: Verify checkout continues after login
        await expect(cartPage.proceedAfterLoginButton).toBeVisible();

        await cartPage.proceedAfterLogin();

        // Step 11: Verify billing address page
        await expect(cartPage.countrySelect).toBeVisible();

        // Step 12: Fill billing address
        await cartPage.fillBillingAddress();

        // Step 13: Proceed to payment
        await cartPage.proceedFromBilling();

        // Step 14: Select bank transfer
        await expect(cartPage.paymentMethodSelect).toBeVisible();

        await cartPage.selectBankTransfer();

        // Step 15: Enter payment details
        await cartPage.fillBankTransferDetails();

        // Step 16: Check payment
        await cartPage.checkPayment();

        // Step 17: Verify payment success
        await expect(cartPage.paymentSuccessMessage).toBeVisible();

        // Step 18: Confirm checkout
        await cartPage.confirmCheckout();

        console.log('Products checked out:', productNames);
        console.log('Customer email:', user.email);
        console.log('Payment success message verified.');
        console.log('Checkout confirmation button clicked.');

    });

});
