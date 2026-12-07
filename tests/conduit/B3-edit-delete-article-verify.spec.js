
const { test, expect } = require('@playwright/test');
const { ConduitAPI } = require('../../src/api/ConduitAPI');

test('B3 - Edit and delete an article, then verify removal', async ({
    page,
    request
}) => {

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

    const registrationBody = await registrationResponse.json();
    const token = registrationBody.user.token;

    expect(token).toBeTruthy();

    // Step 3: Log in through UI
    await page.goto('https://conduit.bondaracademy.com/login');

    await page.getByRole('textbox', { name: 'Email' }).fill(user.email);
    await page.getByRole('textbox', { name: 'Password' }).fill(user.password);
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(
        page.getByRole('link', { name: user.username, exact: true })
    ).toBeVisible();

    // Step 4: Create article through UI
    await page.getByRole('link', { name: 'New Article' }).click();

    const originalArticle = {
        title: `B3 Original Article ${uniqueId}`,
        description: 'Original article description',
        body: 'This is the original article body.',
        tagList: ['playwright', 'automation']
    };

    await page.getByPlaceholder('Article Title').fill(originalArticle.title);
    await page.getByPlaceholder("What's this article about?")
        .fill(originalArticle.description);
    await page.getByPlaceholder('Write your article (in markdown)')
        .fill(originalArticle.body);

    const tagInput = page.getByPlaceholder('Enter tags');

    for (const tag of originalArticle.tagList) {
        await tagInput.fill(tag);
        await tagInput.press('Enter');
    }

    await page.getByRole('button', { name: 'Publish Article' }).click();

    // Step 5: Verify article creation
    await expect(
        page.getByRole('heading', {
            name: originalArticle.title,
            exact: true
        })
    ).toBeVisible();

    // Step 6: Edit the article
await page.getByRole('link', { name: 'Edit Article' }).first().click();
    const updatedArticle = {
        title: `B3 Updated Article ${uniqueId}`,
        description: 'Updated article description',
        body: 'This is the updated article body.',
        tagList: ['playwright', 'updated']
    };

    await page.getByPlaceholder('Article Title').fill(updatedArticle.title);
    await page.getByPlaceholder("What's this article about?")
        .fill(updatedArticle.description);
    await page.getByPlaceholder('Write your article (in markdown)')
        .fill(updatedArticle.body);

    const removeTagButtons = page.locator('.tag-list button');

    while (await removeTagButtons.count() > 0) {
        await removeTagButtons.first().click();
    }

    for (const tag of updatedArticle.tagList) {
        await tagInput.fill(tag);
        await tagInput.press('Enter');
    }

    await page.getByRole('button', { name: 'Publish Article' }).click();

    // Step 7: Verify updated article in UI
    await expect(
        page.getByRole('heading', {
            name: updatedArticle.title,
            exact: true
        })
    ).toBeVisible();

    await expect(
        page.getByText(updatedArticle.body, { exact: true })
    ).toBeVisible();

    // Step 8: Get article slug
    const articleUrl = new URL(page.url());
    const articleSlug = articleUrl.pathname.split('/').pop();

    expect(articleSlug).toBeTruthy();

    // Step 9: Verify updated article through API
    const getArticleResponse = await request.get(
        `https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`,
        {
            headers: {
                Accept: 'application/json',
                Authorization: `Token ${token}`
            }
        }
    );

    expect(getArticleResponse.status()).toBe(200);

    const articleResponseBody = await getArticleResponse.json();

    expect(articleResponseBody.article.title).toBe(updatedArticle.title);
    expect(articleResponseBody.article.description).toBe(updatedArticle.description);
    expect(articleResponseBody.article.body).toBe(updatedArticle.body);

    // Step 10: Delete article through UI
await page.getByRole('button', { name: 'Delete Article' }).first().click();
    // Step 11: Verify article is removed from UI
    await expect(page).not.toHaveURL(new RegExp(articleSlug));

    // Step 12: Verify article removal through API
    const deletedArticleResponse = await request.get(
        `https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`,
        {
            headers: {
                Accept: 'application/json',
                Authorization: `Token ${token}`
            }
        }
    );

    expect(deletedArticleResponse.status()).toBe(404);

    console.log('B3: Article created successfully.');
    console.log('B3: Article edited and updated details verified.');
    console.log('B3: Article deleted successfully.');
    console.log('B3: Article removal verified through API.');
});
