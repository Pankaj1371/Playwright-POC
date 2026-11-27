
const { test, expect } = require('@playwright/test');

test('A2 - Verify customer session is reused', async ({ page }) => {

    // Open homepage using saved authentication
    await page.goto('/');

    // Verify customer is already authenticated
    await expect(
        page.getByRole('link', {
            name: 'Sign in',
            exact: true
        })
    ).toHaveCount(0);

});
