
const { test, expect } = require('@playwright/test');

test.describe('E2 - iFrame Handling', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/iframe');
    });

    test('E2.1 - Verify iFrame is visible', async ({ page }) => {
        const frame = page.locator('#mce_0_ifr');

        await expect(frame).toBeVisible();
    });

    test('E2.2 - Verify text inside iFrame', async ({ page }) => {
        const editorFrame = page.frameLocator('#mce_0_ifr');
        const editorBody = editorFrame.locator('#tinymce');

        await expect(editorBody).toBeVisible();
        await expect(editorBody).toContainText('Your content goes here.');
    });

    test('E2.3 - Enter and verify text inside iFrame', async ({ page }) => {
        const editorFrame = page.frameLocator('#mce_0_ifr');
        const editorBody = editorFrame.locator('#tinymce');

        await editorBody.clear();
        await editorBody.fill('Hello Playwright iFrame');

        await expect(editorBody)
            .toHaveText('Hello Playwright iFrame');
    });

});
