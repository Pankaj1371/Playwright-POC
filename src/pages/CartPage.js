
class CartPage {

    constructor(page) {
        this.page = page;

        // Cart navigation
        this.cartLink = page.locator('[data-test="nav-cart"]');

        // Cart table
        this.cartTable = page.locator('app-cart table');

        // Product rows
        this.cartRows = page.locator('app-cart tbody tr');

        // Product names
        this.productTitles = page.locator('[data-test="product-title"]');

        // Quantity inputs
        this.quantityInputs = page.locator('[data-test="product-quantity"]');

        // Product prices
        this.productPrices = page.locator('[data-test="product-price"]');

        // Individual product totals
        this.linePrices = page.locator('[data-test="line-price"]');

        // Overall cart total
        this.cartTotal = page.locator('[data-test="cart-total"]');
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

    const quantityInput = row.locator(
        '[data-test="product-quantity"]'
    );

    await quantityInput.fill(String(quantity));

    // Trigger the input change through keyboard interaction
    await quantityInput.press('Tab');
}

    // Get individual product price
    async getProductPrice(productName) {
        const row = this.getProductRow(productName);

        const priceText = await row.locator(
            '[data-test="product-price"]'
        ).innerText();

        return Number(priceText.replace('$', '').trim());
    }

    // Get individual product total
    async getProductTotal(productName) {
        const row = this.getProductRow(productName);

        const totalText = await row.locator(
            '[data-test="line-price"]'
        ).innerText();

        return Number(totalText.replace('$', '').trim());
    }

    // Get overall cart total
    async getCartTotal() {
        const totalText = await this.cartTotal.innerText();

        return Number(totalText.replace('$', '').trim());
    }

}

module.exports = { CartPage };
