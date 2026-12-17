const BasePage = require('./BasePage');
const expect = require('../support/expect');
const account = require('../locators/accountLocators');

class AccountPage extends BasePage {
  async openLoginPage() {
    await this.click(account.loginOrRegisterLink);
    await expect(this.page).toHaveURL(/account\/login/);
  }

  // Used from the login page and from the checkout options page
  async chooseRegisterOption() {
    let registerOption = this.page.locator(account.registerRadio);
    if (!(await registerOption.count()) && !(await this.page.locator(account.firstName).count())) {
      if (await this.page.locator(account.logoutLink).count()) await this.logout();
      await this.goto('/index.php?rt=account/login');
      registerOption = this.page.locator(account.registerRadio);
    }
    if (await registerOption.count()) {
      await expect(registerOption).toBeVisible();
      if (!(await registerOption.isChecked())) await registerOption.check();
      await this.click(account.optionContinue);
    } else if (!(await this.page.locator(account.firstName).count())) {
      await this.goto('/index.php?rt=account/create');
    }
    await expect(this.page.locator(account.firstName)).toBeVisible();
  }

  async fillRegistrationForm(user) {
    await this.fill(account.firstName, user.firstName);
    await this.fill(account.lastName, user.lastName);
    await this.fill(account.email, user.email);
    await this.fill(account.telephone, user.telephone);
    await this.fill(account.address, user.address);
    await this.fill(account.city, user.city);
    await this.selectByLabel(account.country, user.country);
    await this.selectByLabel(account.region, user.region);   // waits for the region list
    await this.fill(account.zip, user.zip);
    await this.fill(account.regLoginName, user.loginName);
    await this.fill(account.regPassword, user.password);
    await this.fill(account.regConfirm, user.password);
  }

  async submitRegistration() {
    await this.check(account.agree);
    await this.click(account.registerContinue);
    await expect(this.page).toHaveURL(/account\/success|checkout\/confirm/);
  }

  async register(user) {
    await this.openLoginPage();
    await this.chooseRegisterOption();
    await this.fillRegistrationForm(user);
    await this.submitRegistration();
  }

  async submitLogin(loginName, password) {
    await this.fill(account.loginNameInput, loginName);
    await this.fill(account.loginPassword, password);
    await this.click(account.loginButton);
  }

  async login(loginName, password) {
    await this.openLoginPage();
    await this.submitLogin(loginName, password);
  }

  async expectOnLoginPage() {
    await expect(this.page).toHaveURL(/account\/login/);
    await expect(this.page.locator(account.logoutLink)).toHaveCount(0);
  }

  async logout() {
    const href = await this.page.locator(account.logoutLink).first().getAttribute('href');
    await this.goto(href);
  }

  async openOrderHistory() {
    const href = await this.page.locator(account.historyLink).first().getAttribute('href');
    await this.goto(href);
    await expect(this.page).toHaveURL(/account\/history/);
  }

  async expectOrderListed() {
    await expect(this.page.locator(account.noOrdersText)).toHaveCount(0);
  }
}

module.exports = AccountPage;