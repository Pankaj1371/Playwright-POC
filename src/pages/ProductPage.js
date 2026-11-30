
class ProductPage {

    constructor(page) {
        this.page = page;

        // Search locators
        this.searchInput = page.getByRole('textbox', {
            name: 'Search',
            exact: true
        });

        this.searchButton = page.getByRole('button', {
            name: 'Search',
            exact: true
        });

        // Category filter
        this.hammerCheckbox = page.getByRole('checkbox', {
            name: 'Hammer',
            exact: true
        });

        // Sorting dropdown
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
    }

    // Navigate to homepage
    async navigateToProductsPage() {
        await this.page.goto('/');
    }

    // Search product
    async searchProduct(productName) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    // Select Hammer category
    async selectHammerCategory() {
        await this.hammerCheckbox.check();
    }

    // Sort products
    async sortProducts(sortOption) {
        await this.sortDropdown.selectOption({
            label: sortOption
        });
    }

    // Get product names
    async getProductNames() {

    await this.productCards.first().waitFor({
        state: 'visible'
    });

    const names = await this.productHeadings.allTextContents();

    return names.map(name => name.trim());
}

    // Get product prices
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

}

module.exports = { ProductPage };
