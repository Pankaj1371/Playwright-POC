
const { test, expect } = require('@playwright/test');
const { ConduitAPI } = require('../../src/api/ConduitAPI');

test('B2 - Create article through UI and verify through API', async ({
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

    // Step 3: Open Conduit and log in through UI
    await page.goto('https://conduit.bondaracademy.com/login');

    await page.getByRole('textbox', { name: 'Email' }).fill(user.email);
    await page.getByRole('textbox', { name: 'Password' }).fill(user.password);

    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(
        page.getByRole('link', { name: user.username, exact: true })
    ).toBeVisible();

    // Step 4: Navigate to New Article
    await page.getByRole('link', { name: 'New Article' }).click();

    const article = {
        title: `B2 UI Article ${uniqueId}`,
        description: 'Article created through Conduit UI automation',
        body: 'This article was created through the UI and verified through the API.',
        tagList: ['playwright', 'ui-testing']
    };

    // Step 5: Fill article details
    await page.getByPlaceholder('Article Title').fill(article.title);
    await page.getByPlaceholder("What's this article about?").fill(article.description);
    await page.getByPlaceholder('Write your article (in markdown)').fill(article.body);

    for (const tag of article.tagList) {
        const tagInput = page.getByPlaceholder('Enter tags');
        await tagInput.fill(tag);
        await tagInput.press('Enter');
    }

    // Step 6: Publish article
    await page.getByRole('button', { name: 'Publish Article' }).click();

    // Step 7: Verify article is visible in UI
    await expect(
        page.getByRole('heading', { name: article.title, exact: true })
    ).toBeVisible();

    // Step 8: Get article slug from URL
    await expect(page).toHaveURL(/\/article\//);

    const articleUrl = new URL(page.url());
    const articleSlug = articleUrl.pathname.split('/').pop();

    expect(articleSlug).toBeTruthy();

    // Step 9: Verify article through API
    const apiResponse = await request.get(
        `https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`,
        {
            headers: {
                Accept: 'application/json',
                Authorization: `Token ${token}`
            }
        }
    );

    expect(apiResponse.status()).toBe(200);

    const responseBody = await apiResponse.json();
    const createdArticle = responseBody.article;

    // Step 10: Verify API article details
    expect(createdArticle.slug).toBe(articleSlug);
    expect(createdArticle.title).toBe(article.title);
    expect(createdArticle.description).toBe(article.description);
    expect(createdArticle.body).toBe(article.body);

    expect([...createdArticle.tagList].sort()).toEqual(
        [...article.tagList].sort()
    );

    expect(createdArticle.author.username).toBe(user.username);

    console.log('B2: User logged in successfully through UI.');
    console.log('B2: Article created successfully through UI.');
    console.log('B2: Article verified successfully through API.');
});
