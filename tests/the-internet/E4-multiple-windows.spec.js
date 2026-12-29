
const { test, expect } = require('@playwright/test');

test.describe('E4 - Multiple Windows', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/windows');
    });

    test('E4.1 - Verify the multiple windows page', async ({ page }) => {

        await expect(page.locator('h3'))
            .toHaveText('Opening a new window');

        await expect(page.getByText('Click Here'))
            .toBeVisible();

    });

    test('E4.2 - Open and verify a new window', async ({ page, context }) => {

        const newPagePromise = context.waitForEvent('page');

        await page.getByText('Click Here').click();

        const newPage = await newPagePromise;

        await newPage.waitForLoadState();

        await expect(newPage.locator('h3'))
            .toHaveText('New Window');

        await expect(newPage)
            .toHaveURL(/\/windows\/new$/);

    });

    test('E4.3 - Verify the original page remains open', async ({ page, context }) => {

        const newPagePromise = context.waitForEvent('page');

        await page.getByText('Click Here').click();

        const newPage = await newPagePromise;

        await newPage.waitForLoadState();

        await expect(page.locator('h3'))
            .toHaveText('Opening a new window');

        await expect(newPage.locator('h3'))
            .toHaveText('New Window');

        expect(page.isClosed()).toBe(false);

    });

});
