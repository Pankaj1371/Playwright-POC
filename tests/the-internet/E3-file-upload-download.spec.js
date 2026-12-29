
const { test, expect } = require('@playwright/test');
const path = require('path');

test.describe('E3 - File Upload and Download', () => {

    test('E3.1 - Verify file upload page', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/upload');

        await expect(page.locator('#file-upload')).toBeVisible();
        await expect(page.locator('#file-submit')).toBeVisible();
    });

    test('E3.2 - Upload a file successfully', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/upload');

        const filePath = path.join(
            __dirname,
            '../test-data/sample-upload.txt'
        );

        await page.locator('#file-upload').setInputFiles(filePath);
        await page.locator('#file-submit').click();

        await expect(page.locator('h3'))
            .toHaveText('File Uploaded!');

        await expect(page.locator('#uploaded-files'))
            .toHaveText('sample-upload.txt');
    });

    test('E3.3 - Download a file successfully', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/download');

        const downloadPromise = page.waitForEvent('download');

        await page.getByRole('link', {
            name: 'some-file.txt'
        }).click();

        const download = await downloadPromise;

        expect(download.suggestedFilename()).toBe('some-file.txt');
    });

});
