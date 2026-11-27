
const { test, expect } = require('../../src/fixtures/test-fixtures');

test('Verify customer registration page', async ({ registerPage }) => {

    await registerPage.navigateToRegisterPage();

    await expect(registerPage.registrationHeading).toBeVisible();

    await expect(registerPage.firstNameInput).toBeVisible();

    await expect(registerPage.lastNameInput).toBeVisible();

    await expect(registerPage.dateOfBirthInput).toBeVisible();

    await expect(registerPage.countryDropdown).toBeVisible();

    await expect(registerPage.emailInput).toBeVisible();

    await expect(registerPage.passwordInput).toBeVisible();

    await expect(registerPage.registerButton).toBeVisible();

});
