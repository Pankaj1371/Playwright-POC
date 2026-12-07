
const { test, expect } = require('@playwright/test');
const { ConduitAPI } = require('../../src/api/ConduitAPI');

test('B5 - Favorite and unfavorite an article, then verify count', async ({
    browser,
    request
}) => {

    const uniqueId = Date.now();

    // Step 1: Prepare two users
    const author = {
        username: `author${uniqueId}`,
        email: `author${uniqueId}@example.com`,
        password: 'Test@12345'
    };

    const reader = {
        username: `reader${uniqueId}`,
        email: `reader${uniqueId}@example.com`,
        password: 'Test@12345'
    };

    const conduitAPI = new ConduitAPI(request);

    // Step 2: Register author through API
    const authorRegistration = await conduitAPI.registerUser(author);

    expect(authorRegistration.status()).toBe(201);

    // Step 3: Register reader through API
    const readerRegistration = await conduitAPI.registerUser(reader);

    expect(readerRegistration.status()).toBe(201);

    const readerBody = await readerRegistration.json();
    const readerToken = readerBody.user.token;

    // Step 4: Create separate browser context for author
    const authorContext = await browser.newContext();
    const authorPage = await authorContext.newPage();

    // Step 5: Log in as author
    await authorPage.goto('https://conduit.bondaracademy.com/login');

    await authorPage.getByRole('textbox', { name: 'Email' })
        .fill(author.email);

    await authorPage.getByRole('textbox', { name: 'Password' })
        .fill(author.password);

    await authorPage.getByRole('button', { name: 'Sign in' }).click();

    await expect(
        authorPage.getByRole('link', {
            name: author.username,
            exact: true
        })
    ).toBeVisible();

    // Step 6: Create article as author
    await authorPage.getByRole('link', { name: 'New Article' }).click();

    const articleTitle = `B5 Favorite Article ${uniqueId}`;

    await authorPage.getByPlaceholder('Article Title')
        .fill(articleTitle);

    await authorPage.getByPlaceholder("What's this article about?")
        .fill('Article created for favorite testing');

    await authorPage.getByPlaceholder('Write your article (in markdown)')
        .fill('Testing favorite and unfavorite functionality.');

    await authorPage.getByRole('button', {
        name: 'Publish Article'
    }).click();

    await expect(
        authorPage.getByRole('heading', {
            name: articleTitle,
            exact: true
        })
    ).toBeVisible();

    // Step 7: Extract article slug
    const articleUrl = new URL(authorPage.url());
    const articleSlug = articleUrl.pathname.split('/').pop();

    expect(articleSlug).toBeTruthy();

    // Step 8: Verify initial favorite count through API
    const initialResponse = await request.get(
        `https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`
    );

    expect(initialResponse.status()).toBe(200);

    const initialBody = await initialResponse.json();

    expect(initialBody.article.favoritesCount).toBe(0);

    // Step 9: Create separate browser context for reader
    const readerContext = await browser.newContext();
    const readerPage = await readerContext.newPage();

    // Step 10: Log in as reader
    await readerPage.goto('https://conduit.bondaracademy.com/login');

    await readerPage.getByRole('textbox', { name: 'Email' })
        .fill(reader.email);

    await readerPage.getByRole('textbox', { name: 'Password' })
        .fill(reader.password);

    await readerPage.getByRole('button', { name: 'Sign in' }).click();

    await expect(
        readerPage.getByRole('link', {
            name: reader.username,
            exact: true
        })
    ).toBeVisible();

    // Step 11: Open author's article as reader
    await readerPage.goto(
        `https://conduit.bondaracademy.com/article/${articleSlug}`
    );

    await expect(
        readerPage.getByRole('heading', {
            name: articleTitle,
            exact: true
        })
    ).toBeVisible();

    // Step 12: Locate favorite button
    const favoriteButton = readerPage.getByRole('button', {
        name: /Favorite Article/
    }).first();

    await expect(favoriteButton).toBeVisible();

    // Step 13: Favorite the article
    await favoriteButton.click();

    const unfavoriteButton = readerPage.getByRole('button', {
        name: /Unfavorite Article/
    }).first();

    await expect(unfavoriteButton).toBeVisible();

    // Step 14: Verify favorite count becomes 1 through API
    const favoriteResponse = await request.get(
        `https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`,
        {
            headers: {
                Accept: 'application/json',
                Authorization: `Token ${readerToken}`
            }
        }
    );

    expect(favoriteResponse.status()).toBe(200);

    const favoriteBody = await favoriteResponse.json();

    expect(favoriteBody.article.favorited).toBe(true);
    expect(favoriteBody.article.favoritesCount).toBe(1);

    // Step 15: Unfavorite the article
    await unfavoriteButton.click();

    // Step 16: Verify favorite count returns to 0
    await expect(
        readerPage.getByRole('button', {
            name: /Favorite Article/
        }).first()
    ).toBeVisible();

    const unfavoriteResponse = await request.get(
        `https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`,
        {
            headers: {
                Accept: 'application/json',
                Authorization: `Token ${readerToken}`
            }
        }
    );

    expect(unfavoriteResponse.status()).toBe(200);

    const unfavoriteBody = await unfavoriteResponse.json();

    expect(unfavoriteBody.article.favorited).toBe(false);
    expect(unfavoriteBody.article.favoritesCount).toBe(0);

    console.log('B5: Author created article successfully.');
    console.log('B5: Reader favorited the article.');
    console.log('B5: Favorite count increased to 1.');
    console.log('B5: Reader unfavorited the article.');
    console.log('B5: Favorite count returned to 0.');

    // Step 17: Close browser contexts
    await readerContext.close();
    await authorContext.close();
});
