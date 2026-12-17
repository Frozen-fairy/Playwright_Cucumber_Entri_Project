const { When, Then } = require('@cucumber/cucumber');
const common = require('../locators/commonLocators');
const runtime = require('../support/runtime');
const messages = require('../testdata/messages.json');

When('I open the login page', async function () {
  await this.account.openLoginPage();
});

When('I log in with the registered login name and the {string} value from the test data', async function (key) {
  this.user = runtime.sharedUser;
  await this.account.submitLogin(this.user.loginName, this.data[key]);
});

// Verify popup
Then('I should see the {string} error popup', async function (key) {
  await this.account.verifyPopup(common.errorAlert, messages[key]);
});

Then('I should stay on the login page without being logged in', async function () {
  await this.account.expectOnLoginPage();
});