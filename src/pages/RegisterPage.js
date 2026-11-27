
class RegisterPage {

    constructor(page) {
        this.page = page;

        // Registration form locators
        this.firstNameInput = page.getByPlaceholder('First name *', { exact: true });
        this.lastNameInput = page.getByPlaceholder('Your last name *', { exact: true });
        this.dateOfBirthInput = page.getByPlaceholder('YYYY-MM-DD', { exact: true });

        this.countryDropdown = page.getByRole('combobox');

        this.postalCodeInput = page.getByPlaceholder('Your Postcode *', { exact: true });
        this.houseNumberInput = page.getByPlaceholder('eg. 42 *', { exact: true });
        this.streetInput = page.getByPlaceholder('Your Street *', { exact: true });
        this.cityInput = page.getByPlaceholder('Your City *', { exact: true });
        this.stateInput = page.getByPlaceholder('Your State *', { exact: true });

        this.phoneInput = page.getByPlaceholder('Your phone *', { exact: true });
        this.emailInput = page.getByPlaceholder('Your email *', { exact: true });
        this.passwordInput = page.getByPlaceholder('Your password', { exact: true });

        this.registerButton = page.getByRole('button', {
            name: 'Register',
            exact: true
        });

        this.registrationHeading = page.getByRole('heading', {
            name: 'Customer registration',
            exact: true
        });
    }

    async navigateToRegisterPage() {
        await this.page.goto('/auth/register');
    }

    async fillPersonalDetails(user) {
        await this.firstNameInput.fill(user.firstName);
        await this.lastNameInput.fill(user.lastName);
        await this.dateOfBirthInput.fill(user.dateOfBirth);
    }

    async fillAddressDetails(address) {
        await this.countryDropdown.selectOption({
            label: address.country
        });

        await this.postalCodeInput.fill(address.postalCode);
        await this.houseNumberInput.fill(address.houseNumber);

        await this.streetInput.fill(address.street);
        await this.cityInput.fill(address.city);
        await this.stateInput.fill(address.state);
    }

    async fillContactDetails(user) {
        await this.phoneInput.fill(user.phone);
        await this.emailInput.fill(user.email);
        await this.passwordInput.fill(user.password);
    }

    async clickRegister() {
        await this.registerButton.click();
    }
}

module.exports = { RegisterPage };
