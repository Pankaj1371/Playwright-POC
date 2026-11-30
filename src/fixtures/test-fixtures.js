
const { test: base, expect } = require('@playwright/test');

const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { RegisterPage } = require('../pages/RegisterPage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');

const test = base.extend({

    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    registerPage: async ({ page }, use) => {
        await use(new RegisterPage(page));
    },

    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },

    // A5 - Cart Page Fixture
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    }

});

module.exports = { test, expect };
