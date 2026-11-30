
class ProductPage {

    constructor(page) {
        this.page = page;

        this.cartBadge = page.locator('a[href="/checkout"] span');

        // ==============================
        // SEARCH LOCATORS (A3)
        // ==============================

        this.searchInput = page.getByRole('textbox', {
            name: 'Search',
            exact: true
        });

        this.searchButton = page.getByRole('button', {
            name: 'Search',
            exact: true
        });

        // ==============================
        // CATEGORY FILTER (A3)
        // ==============================

        this.hammerCheckbox = page.getByRole('checkbox', {
            name: 'Hammer',
            exact: true
        });

        // ==============================
        // SORTING LOCATORS (A4)
        // ==============================

        this.sortDropdown = page.getByRole('combobox', {
            name: 'sort',
            exact: true
        });

        // Product headings
        this.productHeadings = page.getByRole('heading', {
            level: 5
        });

        // Product cards
        this.productCards = page.locator('a[href^="/product/"]');

        // ==============================
        // PRODUCT DETAILS LOCATORS (A5)
        // ==============================

        // Add to cart button
        this.addToCartButton = page.getByRole('button', {
            name: 'Add to cart',
            exact: true
        });

        this.cartLink = page.getByRole('link', {
            name: /cart/i
       });

        // Increase quantity button
        this.increaseQuantityButton = page.getByRole('button', {
            name: '+',
            exact: true
        });

        // Quantity input
        this.quantityInput = page.getByRole('spinbutton');
    }

async getCartCount() {
    return Number(await this.cartBadge.innerText());
}
    // ==============================
    // A3 - NAVIGATE TO PRODUCTS PAGE
    // ==============================

    async navigateToProductsPage() {
        await this.page.goto('/');
    }


    // ==============================
    // A3 - SEARCH PRODUCT
    // ==============================

    async searchProduct(productName) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }


    // ==============================
    // A3 - SELECT HAMMER CATEGORY
    // ==============================

    async selectHammerCategory() {
        await this.hammerCheckbox.check();
    }


    // ==============================
    // A4 - SORT PRODUCTS
    // ==============================

    async sortProducts(sortOption) {
        await this.sortDropdown.selectOption({
            label: sortOption
        });
    }


    // ==============================
    // A4 - GET PRODUCT NAMES
    // ==============================

    async getProductNames() {

        await this.productCards.first().waitFor({
            state: 'visible'
        });

        const names = await this.productHeadings.allTextContents();

        return names.map(name => name.trim());
    }


    // ==============================
    // A4 - GET PRODUCT PRICES
    // ==============================

    async getProductPrices() {

        await this.productCards.first().waitFor({
            state: 'visible'
        });

        const cardTexts = await this.productCards.allTextContents();

        return cardTexts.map(text => {

            const match = text.match(/\$\s*(\d+(?:\.\d{2})?)/);

            if (!match) {
                throw new Error(
                    `Product price not found in product card: ${text}`
                );
            }

            return Number(match[1]);
        });
    }


    // ==============================
    // A5 - OPEN PRODUCT DETAILS
    // ==============================

    async openProduct(productName) {

        const product = this.productCards.filter({
            hasText: productName
        }).first();

        await product.click();
    }


    // ==============================
    // A5 - INCREASE PRODUCT QUANTITY
    // ==============================

    async increaseProductQuantity(times) {

        for (let i = 0; i < times; i++) {

            await this.increaseQuantityButton.click();

        }
    }

async openCart() {
    await this.cartLink.click();
}

    // ==============================
    // A5 - ADD PRODUCT TO CART
    // ==============================

    async addProductToCart() {

        await this.addToCartButton.click();

    }

}

module.exports = { ProductPage };
