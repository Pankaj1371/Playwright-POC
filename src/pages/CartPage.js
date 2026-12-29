
const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {
        this.page = page;

        // Cart navigation
        this.cartLink = page.locator('[data-test="nav-cart"]');

        // Cart table
        this.cartTable = page.locator('app-cart table');
        this.cartRows = page.locator('app-cart tbody tr');
        this.productTitles = page.locator('[data-test="product-title"]');
        this.quantityInputs = page.locator('[data-test="product-quantity"]');
        this.productPrices = page.locator('[data-test="product-price"]');
        this.linePrices = page.locator('[data-test="line-price"]');
        this.cartTotal = page.locator('[data-test="cart-total"]');

        // Checkout navigation
        this.proceedFromCartButton = page.locator('[data-test="proceed-1"]');
        this.proceedAfterLoginButton = page.locator('[data-test="proceed-2"]');
        this.proceedFromBillingButton = page.locator('[data-test="proceed-3"]');

        // Billing address
        this.countrySelect = page.locator('[data-test="country"]');
        this.postalCodeInput = page.locator('[data-test="postal_code"]');
        this.houseNumberInput = page.locator('[data-test="house_number"]');
        this.streetInput = page.locator('[data-test="street"]');
        this.cityInput = page.locator('[data-test="city"]');
        this.stateInput = page.locator('[data-test="state"]');

        // Payment
        this.paymentMethodSelect = page.locator('[data-test="payment-method"]');
        this.bankNameInput = page.locator('[data-test="bank_name"]');
        this.accountNameInput = page.locator('[data-test="account_name"]');
        this.accountNumberInput = page.locator('[data-test="account_number"]');

        // Payment button
        this.checkPaymentButton = page.getByRole('button', {
            name: 'Check payment',
            exact: true
        });

        this.paymentSuccessMessage = page.locator('[data-test="payment-success-message"]');
        this.finishButton = page.locator('[data-test="finish"]');
    }

    // Open cart
    async openCart() {
        await this.cartLink.click();
        await this.page.waitForURL('**/checkout');
    }

    // Find product row
    getProductRow(productName) {
        return this.cartRows.filter({
            hasText: productName
        });
    }

    // Get all product names
    async getCartProductNames() {
        const names = await this.productTitles.allTextContents();
        return names.map(name => name.trim());
    }

    // Get product quantity
    async getProductQuantity(productName) {
        const row = this.getProductRow(productName);
        const quantity = row.locator('[data-test="product-quantity"]');

        return Number(await quantity.inputValue());
    }

    // Update product quantity
    async updateProductQuantity(productName, quantity) {
        const row = this.getProductRow(productName);
        const quantityInput = row.locator('[data-test="product-quantity"]');

        await quantityInput.fill(String(quantity));
        await quantityInput.press('Tab');
    }

    // Get individual product price
    async getProductPrice(productName) {
        const row = this.getProductRow(productName);
        const priceText = await row.locator('[data-test="product-price"]').innerText();

        return Number(priceText.replace('$', '').trim());
    }

    // Get individual product total
    async getProductTotal(productName) {
        const row = this.getProductRow(productName);
        const totalText = await row.locator('[data-test="line-price"]').innerText();

        return Number(totalText.replace('$', '').trim());
    }

    // Get overall cart total
    async getCartTotal() {
        const totalText = await this.cartTotal.innerText();

        return Number(totalText.replace('$', '').trim());
    }

    // Proceed from cart
    async proceedFromCart() {
        await expect(this.proceedFromCartButton).toBeEnabled();
        await this.proceedFromCartButton.click();
    }

    // Proceed after login
    async proceedAfterLogin() {
        await expect(this.proceedAfterLoginButton).toBeEnabled();
        await this.proceedAfterLoginButton.click();
    }

    // Fill complete billing address - A6
    async fillBillingAddress() {
        await this.countrySelect.selectOption('IN');

        await this.postalCodeInput.fill('160071');
        await this.postalCodeInput.press('Tab');

        await this.houseNumberInput.fill('42');
        await this.houseNumberInput.press('Tab');

        await this.streetInput.fill('Sector 71');
        await this.streetInput.press('Tab');

        await this.cityInput.fill('SAS Nagar');
        await this.cityInput.press('Tab');

        await this.stateInput.fill('Punjab');
        await this.stateInput.press('Tab');
    }

    // Fill billing address without house number - A7
    async fillBillingAddressWithoutHouseNumber() {
        await this.countrySelect.selectOption('IN');

        await this.postalCodeInput.fill('160071');
        await this.postalCodeInput.press('Tab');

        await this.streetInput.fill('Sector 71');
        await this.streetInput.press('Tab');

        await this.cityInput.fill('SAS Nagar');
        await this.cityInput.press('Tab');

        await this.stateInput.fill('Punjab');
        await this.stateInput.press('Tab');
    }

    // Proceed from billing address
    async proceedFromBilling() {
        await expect(this.proceedFromBillingButton).toBeVisible();
        await expect(this.proceedFromBillingButton).toBeEnabled();

        await this.proceedFromBillingButton.click();
    }

    // Select bank transfer payment
    async selectBankTransfer() {
        await this.paymentMethodSelect.selectOption('bank-transfer');
    }

    // Fill bank transfer details
    async fillBankTransferDetails() {
        await this.bankNameInput.fill('Test Bank');
        await this.accountNameInput.fill('Pankaj Tester');
        await this.accountNumberInput.fill('123456789012');
    }

    // Check payment
    async checkPayment() {
        await expect(this.checkPaymentButton).toBeEnabled();
        await this.checkPaymentButton.click();
    }

    // Confirm checkout
    async confirmCheckout() {
        await expect(this.finishButton).toBeEnabled();
        await this.finishButton.click();
    }
}

module.exports = { CartPage };
