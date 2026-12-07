
const { test, expect } = require('@playwright/test');
const { ConduitAPI } = require('../../src/api/ConduitAPI');

test('B4 - Add and delete a comment', async ({ page, request }) => {

    // Step 1: Generate unique user data
    const uniqueId = Date.now();

    const user = {
        username: `qa${uniqueId}`,
        email: `qa${uniqueId}@example.com`,
        password: 'Test@12345'
    };

    // Step 2: Register user through API
    const conduitAPI = new ConduitAPI(request);

    const registrationResponse = await conduitAPI.registerUser(user);

    expect(registrationResponse.status()).toBe(201);

    // Step 3: Log in through UI
    await page.goto('https://conduit.bondaracademy.com/login');

    await page.getByRole('textbox', { name: 'Email' }).fill(user.email);
    await page.getByRole('textbox', { name: 'Password' }).fill(user.password);

    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(
        page.getByRole('link', { name: user.username, exact: true })
    ).toBeVisible();

    // Step 4: Create an article through UI
    await page.getByRole('link', { name: 'New Article' }).click();

    const articleTitle = `B4 Comment Article ${uniqueId}`;

    await page.getByPlaceholder('Article Title').fill(articleTitle);

    await page.getByPlaceholder("What's this article about?")
        .fill('Article created for comment testing');

    await page.getByPlaceholder('Write your article (in markdown)')
        .fill('This article is created to test adding and deleting comments.');

    await page.getByRole('button', { name: 'Publish Article' }).click();

    // Step 5: Verify article creation
    await expect(
        page.getByRole('heading', {
            name: articleTitle,
            exact: true
        })
    ).toBeVisible();

    // Step 6: Add a comment
    const commentText = `B4 Test Comment ${uniqueId}`;

    await page.getByPlaceholder('Write a comment...')
        .fill(commentText);

    await page.getByRole('button', { name: 'Post Comment' }).click();

    // Step 7: Verify comment is visible
    await expect(
        page.getByText(commentText, { exact: true })
    ).toBeVisible();

    // Step 8: Locate the comment card
    const commentCard = page.locator('.card').filter({
        hasText: commentText
    });

    await expect(commentCard).toBeVisible();

    // Step 9: Delete the comment
    await commentCard.locator('.mod-options').click();

    // Step 10: Verify comment is removed
    await expect(
        page.getByText(commentText, { exact: true })
    ).toHaveCount(0);

    console.log('B4: Article created successfully.');
    console.log('B4: Comment added and verified successfully.');
    console.log('B4: Comment deleted successfully.');
});
