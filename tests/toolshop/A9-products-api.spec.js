
const { test, expect } = require('../../src/fixtures/test-fixtures');
const { ProductsAPI } = require('../../src/api/ProductsAPI');

test.describe('A9 - Products API Testing', () => {

    test('A9.1 - Verify GET products API status and response structure', async ({ request }) => {

        // Step 1: Create Products API helper
        const productsAPI = new ProductsAPI(request);

        // Step 2: Send GET request for page 1
        const response = await productsAPI.getProducts(1);

        // Step 3: Verify HTTP status
        expect(response.status()).toBe(200);

        // Step 4: Read response body
        const responseBody = await response.json();

        // Step 5: Verify pagination structure
        expect(responseBody.current_page).toBe(1);
        expect(responseBody.data).toBeInstanceOf(Array);

        expect(responseBody.from).toBe(1);
        expect(responseBody.to).toBe(responseBody.data.length);
        expect(responseBody.per_page).toBeGreaterThan(0);
        expect(responseBody.last_page).toBeGreaterThan(0);
        expect(responseBody.total).toBeGreaterThan(0);

        // Step 6: Verify product records
        expect(responseBody.data.length).toBeGreaterThan(0);
        expect(responseBody.data.length).toBeLessThanOrEqual(
            responseBody.per_page
        );

        for (const product of responseBody.data) {
            expect(product.id).toBeTruthy();
            expect(product.name).toBeTruthy();
            expect(product.description).toBeTruthy();
            expect(typeof product.price).toBe('number');
        }

        console.log('Total Products:', responseBody.total);
        console.log('Products Per Page:', responseBody.per_page);
        console.log('Total Pages:', responseBody.last_page);
    });

    test('A9.2 - Verify products API pagination', async ({ request }) => {

        // Step 1: Create API helper
        const productsAPI = new ProductsAPI(request);

        // Step 2: Fetch first page
        const firstPageResponse = await productsAPI.getProducts(1);

        expect(firstPageResponse.status()).toBe(200);

        const firstPageBody = await firstPageResponse.json();

        // Step 3: Fetch second page
        const secondPageResponse = await productsAPI.getProducts(2);

        expect(secondPageResponse.status()).toBe(200);

        const secondPageBody = await secondPageResponse.json();

        // Step 4: Verify page numbers
        expect(firstPageBody.current_page).toBe(1);
        expect(secondPageBody.current_page).toBe(2);

        // Step 5: Verify product records exist on both pages
        expect(firstPageBody.data.length).toBeGreaterThan(0);
        expect(secondPageBody.data.length).toBeGreaterThan(0);

        // Step 6: Verify total product count remains consistent
        expect(secondPageBody.total).toBe(firstPageBody.total);

        console.log('First Page Products:', firstPageBody.data.length);
        console.log('Second Page Products:', secondPageBody.data.length);
    });

});
