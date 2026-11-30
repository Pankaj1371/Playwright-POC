
const { test, expect } = require('../../src/fixtures/test-fixtures');

test('A10 - Mock Products API and verify empty state', async ({
    productPage,
    page
}) => {

    // Step 1: Intercept the Products API request
    await page.route('**/products**', async (route) => {

        // Step 2: Create a mock API response with empty products
        const mockResponse = {
            current_page: 1,
            data: [],
            from: null,
            last_page: 1,
            per_page: 9,
            to: null,
            total: 0
        };

        // Step 3: Return the mocked response
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(mockResponse)
        });
    });

    // Step 4: Open the products page
    await productPage.navigateToProductsPage();

    // Step 5: Search for a product
    await productPage.searchProduct('testing product');

    // Step 6: Verify empty state message
    await expect(
        page.getByText('There are no products found.', {
            exact: true
        })
    ).toBeVisible();

    // Step 7: Verify that no product cards are displayed
    await expect(
        productPage.productCards
    ).toHaveCount(0);

});
