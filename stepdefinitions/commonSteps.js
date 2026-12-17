const { Given, When, Then } = require('@cucumber/cucumber');
const runtime = require('../support/runtime');
const { buildUser } = require('../utils/dataHelper');
const users = require('../testdata/users.json');
const messages = require('../testdata/messages.json');

Given('I am on the Automation Test Store home page', async function () {
  await this.home.open();
});

When('I register a new account', async function () {
  this.user = buildUser(users.newUser);
  await this.account.register(this.user);
});

When('I choose the Register Account checkout option', async function () {
  await this.account.chooseRegisterOption();
});

When('I fill in and submit the registration form', async function () {
  this.user = buildUser(users.newUser);
  await this.account.fillRegistrationForm(this.user);
  await this.account.submitRegistration();
});

When('I log in with the existing account', async function () {
  this.user = runtime.sharedUser;
  await this.account.login(this.user.loginName, this.user.password);
});

When('I log in with the account created in this scenario', async function () {
  await this.account.login(this.user.loginName, this.user.password);
});

When('I log out', async function () {
  await this.account.logout();
});

// H1 header verify
Then('I should see the {string} message in the page header', async function (key) {
  const header = await this.account.verifyHeader(messages[key]);
  this.log(`Page header: ${header}`);
});