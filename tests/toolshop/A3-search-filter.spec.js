
const { test, expect } = require('../../src/fixtures/test-fixtures');

test('A3 - Search product, apply category filter and verify results', async ({
    productPage
}) => {

    // Step 1: Open Toolshop homepage
    await productPage.navigateToProductsPage();

    // Step 2: Search for Hammer
    await productPage.searchProduct('Hammer');

    // Step 3: Verify search heading
    await expect(
        productPage.page.getByRole('heading', {
            name: 'Searched for: Hammer'
        })
    ).toBeVisible();

    // Step 4: Verify search results are displayed
    await expect(
        productPage.productHeadings.first()
    ).toBeVisible();

    // Step 5: Select Hammer category
    await productPage.selectHammerCategory();

    // Step 6: Verify Hammer category is selected
    await expect(
        productPage.hammerCheckbox
    ).toBeChecked();

    // Step 7: Verify products are displayed
    await expect(
        productPage.productHeadings.first()
    ).toBeVisible();

    // Step 8: Verify product results are not empty
    const productNames =
        await productPage.productHeadings.allTextContents();

    expect(productNames.length).toBeGreaterThan(0);

});
