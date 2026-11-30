
const { test, expect } = require('../../src/fixtures/test-fixtures');

test.describe('A5 - Cart Management', () => {

    test('A5 - Add multiple products, update quantities and verify cart totals', async ({
        page,
        productPage,
        cartPage
    }) => {

        const hammer = 'Claw Hammer with Shock Reduction Grip';
        const pliers = 'Combination Pliers';

        // Step 1: Open Toolshop
        await productPage.navigateToProductsPage();

        // Step 2: Search and open Hammer
        await productPage.searchProduct('Hammer');
        await productPage.openProduct('Hammer');

        // Step 3: Add Hammer to cart
        await productPage.addProductToCart();

        // Step 4: Verify cart count is 1
        await expect.poll(async () => {
            return await productPage.getCartCount();
        }).toBe(1);

        // Step 5: Return to homepage
        await productPage.navigateToProductsPage();

        // Step 6: Search and open Pliers
        await productPage.searchProduct('Pliers');
        await productPage.openProduct('Pliers');

        // Step 7: Add Pliers to cart
        await productPage.addProductToCart();

        // Step 8: Verify cart count is 2
        await expect.poll(async () => {
            return await productPage.getCartCount();
        }).toBe(2);

        // Step 9: Open cart
        await cartPage.openCart();

        // Step 10: Verify cart table
        await expect(cartPage.cartTable).toBeVisible();

        // Step 11: Verify both products are present
        const productNames = await cartPage.getCartProductNames();

        expect(productNames).toContain(hammer);
        expect(productNames).toContain(pliers);

        // Step 12: Verify initial quantities
        expect(await cartPage.getProductQuantity(hammer)).toBe(1);
        expect(await cartPage.getProductQuantity(pliers)).toBe(1);

        // Step 13: Get product prices
        const hammerPrice = await cartPage.getProductPrice(hammer);
        const pliersPrice = await cartPage.getProductPrice(pliers);

        // Step 14: Verify initial cart total
        const initialTotal = hammerPrice + pliersPrice;

        await expect.poll(async () => {
            return await cartPage.getCartTotal();
        }).toBeCloseTo(initialTotal, 2);

        // Step 15: Change Hammer quantity from 1 to 2
        await cartPage.updateProductQuantity(hammer, 2);

        // Step 16: Verify Hammer quantity
        await expect.poll(async () => {
            return await cartPage.getProductQuantity(hammer);
        }).toBe(2);

        // Step 17: Verify updated Hammer total
        await expect.poll(async () => {
            return await cartPage.getProductTotal(hammer);
        }).toBeCloseTo(hammerPrice * 2, 2);

        // Step 18: Verify updated cart total
        const updatedTotal = (hammerPrice * 2) + pliersPrice;

        await expect.poll(async () => {
            return await cartPage.getCartTotal();
        }).toBeCloseTo(updatedTotal, 2);

        // Change Hammer quantity from 1 to 2
await cartPage.updateProductQuantity(hammer, 2);

// Verify quantity
await expect.poll(async () => {
    return await cartPage.getProductQuantity(hammer);
}).toBe(2);

// Verify individual product total
await expect.poll(async () => {
    return await cartPage.getProductTotal(hammer);
}).toBeCloseTo(hammerPrice * 2, 2);

// Verify overall cart total
await expect.poll(async () => {
    return await cartPage.getCartTotal();
}).toBeCloseTo(updatedTotal, 2);

        // Final execution details
        console.log('Verified Products:', productNames);
        console.log('Hammer Price:', hammerPrice);
        console.log('Pliers Price:', pliersPrice);
        console.log('Initial Cart Total:', initialTotal);
        console.log('Updated Cart Total:', updatedTotal);
        console.log('Final Cart Total:', await cartPage.getCartTotal());

    });

});
