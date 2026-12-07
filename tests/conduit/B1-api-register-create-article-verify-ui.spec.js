
const { test, expect } = require('@playwright/test');
const { ConduitAPI } = require('../../src/api/ConduitAPI');

test('B1 - Register user and create article through API, then verify in UI', async ({
    request,
    page
}) => {

    // Step 1: Generate unique user data
    const uniqueId = Date.now();

    const user = {
        username: `qa${uniqueId}`,
        email: `qa${uniqueId}@example.com`,
        password: 'Test@12345'
    };

    // Step 2: Create Conduit API helper
    const conduitAPI = new ConduitAPI(request);

    // Step 3: Register user through API
    const registrationResponse = await conduitAPI.registerUser(user);

    expect(registrationResponse.status()).toBe(201);

    const registrationBody = await registrationResponse.json();

    expect(registrationBody.user.email).toBe(user.email);
    expect(registrationBody.user.username).toBe(user.username);
    expect(registrationBody.user.id).toBeTruthy();
    expect(registrationBody.user.token).toBeTruthy();

    // Step 4: Extract authentication token
    const token = registrationBody.user.token;

    // Step 5: Prepare article data
    const article = {
        title: `B1 API Article ${uniqueId}`,
        description: 'Article created through API automation',
        body: 'This article was created using the Conduit API and verified through the UI.',
        tagList: ['playwright', 'automation']
    };

    // Step 6: Create article through API
    const articleResponse = await conduitAPI.createArticle(token, article);

    expect(articleResponse.status()).toBe(201);

    const articleBody = await articleResponse.json();

    // Step 7: Verify API article response
    expect(articleBody.article.title).toBe(article.title);
    expect(articleBody.article.description).toBe(article.description);
    expect(articleBody.article.body).toBe(article.body);

    expect(articleBody.article.tagList).toHaveLength(article.tagList.length);
    expect([...articleBody.article.tagList].sort()).toEqual(
        [...article.tagList].sort()
    );

    expect(articleBody.article.author.username).toBe(user.username);
    expect(articleBody.article.slug).toBeTruthy();

    // Step 8: Navigate to the created article
    const articleSlug = articleBody.article.slug;

    await page.goto(
        `https://conduit.bondaracademy.com/article/${articleSlug}`
    );

    // Step 9: Verify article details in UI
    await expect(
        page.getByRole('heading', {
            name: article.title,
            exact: true
        })
    ).toBeVisible();

    await expect(
        page.getByText(article.body, { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText(user.username, { exact: true }).first()
    ).toBeVisible();

    console.log('B1: User registered successfully through API.');
    console.log('B1: Article created successfully through API.');
    console.log('B1: Article title verified in UI.');
    console.log('B1: Article body verified in UI.');
    console.log('B1: Article author verified in UI.');
});
