
const { test, expect } = require('@playwright/test');

test.describe('E1 - JavaScript Alerts', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    });

    test('E1.1 - Handle JavaScript Alert', async ({ page }) => {

        page.once('dialog', async dialog => {
            expect(dialog.type()).toBe('alert');
            await dialog.accept();
        });

        await page.getByRole('button', {
            name: 'Click for JS Alert'
        }).click();

        await expect(page.locator('#result'))
            .toHaveText('You successfully clicked an alert');

    });

    test('E1.2 - Handle JavaScript Confirm', async ({ page }) => {

        page.once('dialog', async dialog => {
            expect(dialog.type()).toBe('confirm');
            await dialog.accept();
        });

        await page.getByRole('button', {
            name: 'Click for JS Confirm'
        }).click();

        await expect(page.locator('#result'))
            .toHaveText('You clicked: Ok');

    });

    test('E1.3 - Handle JavaScript Prompt', async ({ page }) => {

        page.once('dialog', async dialog => {
            expect(dialog.type()).toBe('prompt');
            await dialog.accept('Hello Playwright');
        });

        await page.getByRole('button', {
            name: 'Click for JS Prompt'
        }).click();

        await expect(page.locator('#result'))
            .toHaveText('You entered: Hello Playwright');

    });

    test('E1.4 - Dismiss JavaScript Confirm', async ({ page }) => {

        page.once('dialog', async dialog => {
            expect(dialog.type()).toBe('confirm');
            await dialog.dismiss();
        });

        await page.getByRole('button', {
            name: 'Click for JS Confirm'
        }).click();

        await expect(page.locator('#result'))
            .toHaveText('You clicked: Cancel');

    });

});
