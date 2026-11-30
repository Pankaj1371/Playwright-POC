
const { test, expect } = require('../../src/fixtures/test-fixtures');

// Verify product names are sorted
async function verifyNameSorting(productPage, order) {

    await expect.poll(async () => {

        const names = await productPage.getProductNames();

        if (names.length === 0) {
            return false;
        }

        const actualNames = names.map(name => name.trim());

        const expectedNames = [...actualNames].sort((a, b) => {

            return order === 'ascending'
                ? a.localeCompare(b)
                : b.localeCompare(a);

        });

        return JSON.stringify(actualNames) ===
            JSON.stringify(expectedNames);

    }, {
        message: `Products should be sorted by name in ${order} order`,
        timeout: 10000
    }).toBe(true);
}


// Verify product prices are sorted
async function verifyPriceSorting(productPage, order) {

    await expect.poll(async () => {

        const prices = await productPage.getProductPrices();

        if (prices.length === 0) {
            return false;
        }

        return prices.every((price, index) => {

            if (index === 0) {
                return true;
            }

            const previousPrice = prices[index - 1];

            return order === 'ascending'
                ? previousPrice <= price
                : previousPrice >= price;

        });

    }, {
        message: `Products should be sorted in ${order} order`,
        timeout: 10000
    }).toBe(true);
}


test.describe('A4 - Product Sorting', () => {

    test.beforeEach(async ({ productPage }) => {
        await productPage.navigateToProductsPage();
    });

    test('A4.1 - Sort products by Name A-Z', async ({ productPage }) => {

        await productPage.sortProducts('Name (A - Z)');

        await verifyNameSorting(productPage, 'ascending');

    });

    test('A4.2 - Sort products by Name Z-A', async ({ productPage }) => {

        await productPage.sortProducts('Name (Z - A)');

        await verifyNameSorting(productPage, 'descending');

    });

    test('A4.3 - Sort products by Price Low-High', async ({ productPage }) => {

        await productPage.sortProducts('Price (Low - High)');

        await verifyPriceSorting(productPage, 'ascending');

    });

    test('A4.4 - Sort products by Price High-Low', async ({ productPage }) => {

        await productPage.sortProducts('Price (High - Low)');

        await verifyPriceSorting(productPage, 'descending');

    });

});
