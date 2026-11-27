
const { test, expect } = require('../../src/fixtures/test-fixtures');

const { AuthAPI } = require('../../src/api/AuthAPI');

const { TestData } = require('../../src/data/test-data');

test('@smoke A1 - Register user through API and login through UI', async ({
    request,
    loginPage,
    page
}) => {

    // Step 1: Generate unique user data
    const user = TestData.generateUser();

    // Step 2: Create API helper
    const authAPI = new AuthAPI(request);

    // Step 3: Register user through API
    const apiResponse = await authAPI.registerUser({

        first_name: user.firstName,
        last_name: user.lastName,
        email: user.email,
        password: user.password

    });

    // Step 4: Verify API response

// Verify API registration response
expect(apiResponse.status()).toBe(201);

const responseBody = await apiResponse.json();

expect(responseBody.email).toBe(user.email);
expect(responseBody.first_name).toBe(user.firstName);
expect(responseBody.last_name).toBe(user.lastName);
expect(responseBody.id).toBeTruthy();


    // Step 5: Navigate to login page
    await loginPage.navigateToLoginPage();

    // Step 6: Login using the registered credentials
    await loginPage.login(user.email, user.password);

    // Step 7: Verify successful login
    await expect(page).not.toHaveURL(/\/auth\/login/);

    await expect(
        page.getByRole('link', {
            name: 'Sign in',
            exact: true
        })
    ).toHaveCount(0);

});
