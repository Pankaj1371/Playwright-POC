
const { test, expect } = require('../../src/fixtures/test-fixtures');

test.describe('A8 - Parameterized Login Testing', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigateToLoginPage();
    });

    const loginScenarios = [
        {
            scenario: 'Valid email and password',
            email: process.env.TOOLSHOP_EMAIL,
            password: process.env.TOOLSHOP_PASSWORD,
            expected: 'success'
        },
        {
            scenario: 'Invalid password',
            email: process.env.TOOLSHOP_EMAIL,
            password: 'WrongPassword@123',
            expected: 'failure'
        },
        {
            scenario: 'Empty email and password',
            email: '',
            password: '',
            expected: 'empty'
        },
        {
            scenario: 'Invalid email format',
            email: 'invalid-email',
            password: 'Test@12345',
            expected: 'invalid-email'
        }
    ];

    for (const data of loginScenarios) {

        test(`A8 - ${data.scenario}`, async ({ loginPage, page }) => {

            // Enter test data
            await loginPage.emailInput.fill(data.email);
            await loginPage.passwordInput.fill(data.password);

            // Empty email and password
            if (data.expected === 'empty') {

                await loginPage.clickLogin();

                await expect(loginPage.loginHeading).toBeVisible();

                await expect(
                    page.getByRole('link', {
                        name: 'Sign in'
                    })
                ).toBeVisible();

            }

            // Invalid email format
            else if (data.expected === 'invalid-email') {

                const validity = await loginPage.emailInput.evaluate(
                    element => ({
                        valid: element.checkValidity(),
                        typeMismatch: element.validity.typeMismatch
                    })
                );

                expect(validity.valid).toBe(false);
                expect(validity.typeMismatch).toBe(true);

                await expect(loginPage.loginHeading).toBeVisible();

            }

            // Valid login and invalid password
            else {

                await loginPage.clickLogin();

                if (data.expected === 'success') {

                    // Verify successful login
                    await expect(
                        page.getByRole('button', {
                            name: 'PANKAJ KUMAR',
                            exact: true
                        })
                    ).toBeVisible();

                    // Verify My Account page
                    await expect(
                        page.getByRole('heading', {
                            name: 'My account',
                            exact: true
                        })
                    ).toBeVisible();

                } else {

                    // Verify invalid credentials error
                    await expect(
                        page.getByText('Invalid email or password')
                    ).toBeVisible();

                }
            }
        });
    }
});
