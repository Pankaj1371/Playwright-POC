
const { test, expect } = require('@playwright/test');
const { ConduitAPI } = require('../../src/api/ConduitAPI');

test('B6 - Follow and unfollow another user using two browser contexts', async ({
    browser,
    request
}) => {

    const uniqueId = Date.now();

    // User A - Follower
    const userA = {
        username: `userA${uniqueId}`,
        email: `userA${uniqueId}@example.com`,
        password: 'Test@12345'
    };

    // User B - User to be followed
    const userB = {
        username: `userB${uniqueId}`,
        email: `userB${uniqueId}@example.com`,
        password: 'Test@12345'
    };

    const conduitAPI = new ConduitAPI(request);

    // Step 1: Register both users through API
    const registrationA = await conduitAPI.registerUser(userA);
    expect(registrationA.status()).toBe(201);

    const registrationB = await conduitAPI.registerUser(userB);
    expect(registrationB.status()).toBe(201);

    // Get User A token for relationship verification
    const userABody = await registrationA.json();
    const userAToken = userABody.user.token;

    // Step 2: Create two independent browser contexts
    const contextA = await browser.newContext();
    const contextB = await browser.newContext();

    const pageA = await contextA.newPage();
    const pageB = await contextB.newPage();

    try {
        // Step 3: Login User A in Context A
        await pageA.goto('https://conduit.bondaracademy.com/login');

        await pageA.getByRole('textbox', { name: 'Email' }).fill(userA.email);
        await pageA.getByRole('textbox', { name: 'Password' }).fill(userA.password);
        await pageA.getByRole('button', { name: 'Sign in' }).click();

        await expect(
            pageA.getByRole('link', { name: userA.username, exact: true })
        ).toBeVisible();

        // Step 4: Login User B in Context B
        await pageB.goto('https://conduit.bondaracademy.com/login');

        await pageB.getByRole('textbox', { name: 'Email' }).fill(userB.email);
        await pageB.getByRole('textbox', { name: 'Password' }).fill(userB.password);
        await pageB.getByRole('button', { name: 'Sign in' }).click();

        await expect(
            pageB.getByRole('link', { name: userB.username, exact: true })
        ).toBeVisible();

        // Step 5: User B opens their own profile
        await pageB.goto(
            `https://conduit.bondaracademy.com/profile/${userB.username}`
        );

        await expect(
            pageB.getByRole('heading', { name: userB.username, exact: true })
        ).toBeVisible();

        // Step 6: User A opens User B's profile
        await pageA.goto(
            `https://conduit.bondaracademy.com/profile/${userB.username}`
        );

        await expect(
            pageA.getByRole('heading', { name: userB.username, exact: true })
        ).toBeVisible();

        // Step 7: User A follows User B
        const followButton = pageA.getByRole('button', {
            name: new RegExp(`Follow ${userB.username}`)
        });

        await expect(followButton).toBeVisible();
        await followButton.click();

        // Verify Follow button changes to Unfollow
        const unfollowButton = pageA.getByRole('button', {
            name: new RegExp(`Unfollow ${userB.username}`)
        });

        await expect(unfollowButton).toBeVisible();

        // Step 8: Verify follow status through API using User A token
        const followingResponse = await request.get(
            `https://conduit-api.bondaracademy.com/api/profiles/${userB.username}`,
            {
                headers: {
                    Accept: 'application/json',
                    Authorization: `Token ${userAToken}`
                }
            }
        );

        expect(followingResponse.status()).toBe(200);

        const followingBody = await followingResponse.json();
        expect(followingBody.profile.following).toBe(true);

        // Step 9: User A unfollows User B
        await unfollowButton.click();

        // Verify Follow button appears again
        await expect(
            pageA.getByRole('button', {
                name: new RegExp(`Follow ${userB.username}`)
            })
        ).toBeVisible();

        // Step 10: Verify unfollow status through API
        const unfollowingResponse = await request.get(
            `https://conduit-api.bondaracademy.com/api/profiles/${userB.username}`,
            {
                headers: {
                    Accept: 'application/json',
                    Authorization: `Token ${userAToken}`
                }
            }
        );

        expect(unfollowingResponse.status()).toBe(200);

        const unfollowingBody = await unfollowingResponse.json();
        expect(unfollowingBody.profile.following).toBe(false);

    } finally {
        // Close both independent browser contexts
        await contextA.close();
        await contextB.close();
    }
});
