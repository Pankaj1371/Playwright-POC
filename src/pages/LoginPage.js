
class LoginPage {

    constructor(page) {
        this.page = page;

        // Login page locators
        this.emailInput = page.locator('[data-test="email"]');

        this.passwordInput = page.getByRole('textbox', {
            name: 'Password *',
            exact: true
        });

        this.loginButton = page.getByRole('button', {
            name: 'Login',
            exact: true
        });

        this.loginHeading = page.getByRole('heading', {
            name: 'Login',
            exact: true
        });

        this.registerLink = page.getByRole('link', {
            name: 'Register your account'
        });
    }

    async navigateToLoginPage() {
        await this.page.goto('/auth/login');
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async login(email, password) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}

module.exports = { LoginPage };
