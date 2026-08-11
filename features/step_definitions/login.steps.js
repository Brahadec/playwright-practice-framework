const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');

let loginPage;

Given('I am on the login page', async function () {
  loginPage = new LoginPage(this.page);
  await loginPage.navigate();
});

When('I enter username {string} and password {string}', async function (username, password) {
  await loginPage.login(username, password);
  await this.page.waitForTimeout(1000);
});

Then('I should see the message {string}', async function (expectedMessage) {
  await expect(this.page.locator('body')).toContainText(expectedMessage);
});