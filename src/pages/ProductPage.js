
class ProductPage {

    constructor(page) {
        this.page = page;

        this.searchInput = page.getByRole('textbox', {
            name: 'Search',
            exact: true
        });

        this.searchButton = page.getByRole('button', {
            name: 'Search',
            exact: true
        });

        this.hammerCheckbox = page.getByRole('checkbox', {
            name: 'Hammer',
            exact: true
        });

        this.productHeadings = page.getByRole('heading', {
            level: 5
        });
    }

    async navigateToProductsPage() {
        await this.page.goto('/');
    }

    async searchProduct(productName) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    async selectHammerCategory() {
        await this.hammerCheckbox.check();
    }

}

module.exports = { ProductPage };
