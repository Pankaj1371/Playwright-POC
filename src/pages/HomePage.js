
class HomePage {

    constructor(page) {
        this.page = page;

        this.homePageHeading = page.getByRole('heading', {
            name: 'Practice Software Testing - Toolshop',
            level: 1
        });

        this.searchInput = page.getByRole('textbox', {
            name: 'Search'
        });
    }

    async navigateToHomePage() {
        await this.page.goto('/');
    }

    async getPageTitle() {
        return await this.page.title();
    }

    async verifyHomePageHeading() {
        return await this.homePageHeading.isVisible();
    }
}

module.exports = { HomePage };
