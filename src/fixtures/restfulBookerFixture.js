
const { test: base, expect } = require('@playwright/test');

const test = base.extend({
    apiContext: async ({ playwright }, use) => {
        const apiContext = await playwright.request.newContext({
            baseURL: 'https://restful-booker.herokuapp.com',
            extraHTTPHeaders: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        await use(apiContext);

        await apiContext.dispose();
    },

    authToken: async ({ apiContext }, use) => {
        const response = await apiContext.post('/auth', {
            data: {
                username: 'admin',
                password: 'password123'
            }
        });

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.token).toBeTruthy();

        await use(responseBody.token);
    }
});

module.exports = { test, expect };
