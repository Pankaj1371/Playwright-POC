
const { test, expect } = require('../../src/fixtures/test-fixtures');
const { AuthAPI } = require('../../src/api/AuthAPI');
const { TestData } = require('../../src/data/test-data');

test.describe('A8 - Parameterized Login Testing', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigateToLoginPage();
    });

    async function createFreshUser(request) {
        const user = TestData.generateUser();
        const authAPI = new AuthAPI(request);

        const response = await authAPI.registerUser({
            first_name: user.firstName,
            last_name: user.lastName,
            email: user.email,
            password: user.password
        });

        expect(
            response.status(),
            'Fresh test user registration should return 201'
        ).toBe(201);

        return user;
    }

    const loginScenarios = [
        {
            scenario: 'Valid email and password',
            expected: 'success'
        },
        {
            scenario: 'Invalid password',
            expected: 'failure'
        },
        {
            scenario: 'Empty email and password',
            expected: 'empty'
        },
        {
            scenario: 'Invalid email format',
            expected: 'invalid-email'
        }
    ];

    for (const data of loginScenarios) {

        test(`A8 - ${data.scenario}`, async ({
            loginPage,
            page,
            request
        }) => {

            let email = '';
            let password = '';

            if (
                data.expected === 'success' ||
                data.expected === 'failure'
            ) {
                const user = await createFreshUser(request);

                email = user.email;

                password = data.expected === 'success'
                    ? user.password
                    : `${user.password}_Wrong`;
            }

            if (data.expected === 'invalid-email') {
                email = 'invalid-email';
                password = 'Test@12345';
            }

            await loginPage.emailInput.fill(email);
            await loginPage.passwordInput.fill(password);

            if (data.expected === 'empty') {

                await loginPage.clickLogin();

                await expect(loginPage.loginHeading).toBeVisible();

                await expect(
                    page.getByRole('link', {
                        name: 'Sign in',
                        exact: true
                    })
                ).toBeVisible();

            } else if (data.expected === 'invalid-email') {

                const validity = await loginPage.emailInput.evaluate(
                    element => ({
                        valid: element.checkValidity(),
                        typeMismatch: element.validity.typeMismatch
                    })
                );

                expect(validity.valid).toBe(false);
                expect(validity.typeMismatch).toBe(true);

                await expect(loginPage.loginHeading).toBeVisible();

            } else {

                await loginPage.clickLogin();

                if (data.expected === 'success') {

                    await expect(
                        page.getByRole('heading', {
                            name: 'My account',
                            exact: true
                        })
                    ).toBeVisible();

                    await expect(
                        page.getByRole('link', {
                            name: 'Sign in',
                            exact: true
                        })
                    ).toHaveCount(0);

                } else {

                    await expect(
                        page.getByText('Invalid email or password')
                    ).toBeVisible();

                }
            }
        });
    }
});
