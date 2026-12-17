const expect = require('../support/expect');
const common = require('../locators/commonLocators');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(path = '/') {
    await this.page.goto(path);
  }

  // Action 1: click and fill
  async click(selector) {
    await this.page.locator(selector).first().click();
  }

  async fill(selector, value) {
    await this.page.locator(selector).first().fill(value);
  }

  async check(selector) {
    await this.page.locator(selector).first().check();
  }

  async selectByLabel(selector, label) {
    await this.page.locator(selector).first().selectOption({ label });
  }

  // Action 2: verify popup message
  async verifyPopup(selector, expectedText) {
    await expect(this.page.locator(selector).first()).toContainText(expectedText);
  }

  // Action 3: retrieve data with textContent()
  async getText(selector) {
    const element = this.page.locator(selector).first();
    await element.waitFor();
    return (await element.textContent()).trim();
  }

  // Action 3: retrieve data with innerText()
  async getInnerText(selector) {
    const element = this.page.locator(selector).first();
    await element.waitFor();
    return (await element.innerText()).trim();
  }

  // Action 4: verify the H1 header
  async verifyHeader(expectedText) {
    const h1 = this.page.locator(common.header).first();
    await expect(h1).toContainText(expectedText);
    return (await h1.innerText()).trim();
  }
}

module.exports = BasePage;