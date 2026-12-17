const BasePage = require('./BasePage');
const expect = require('../support/expect');
const common = require('../locators/commonLocators');
const home = require('../locators/homeLocators');
const { parsePrice } = require('../utils/dataHelper');

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

class HomePage extends BasePage {
  async open() {
    await this.goto('/');
    await expect(this.page.locator(home.searchBox)).toBeVisible();
  }

  async search(keyword) {
    if (/account\/success/.test(this.page.url())) await this.open();
    await this.fill(home.searchBox, keyword);
    await this.click(home.searchButton);
  }

  async expectResults() {
    await expect(this.page).toHaveURL(/product\/search/);
    await expect(this.page.locator(home.productNames).first()).toBeVisible();
  }

  async expectNoResult(message) {
    await expect(this.page.locator(common.contentPanel)).toContainText(message);
    await expect(this.page.locator(home.productNames)).toHaveCount(0);
  }

  async openMenu(name) {
    await this.click(home.menuLink(name));
  }

  async openSubMenu(menu, subMenu) {
    await this.page.locator(home.menuLink(menu)).first().hover();
    await this.click(home.menuLink(subMenu));
  }

  async openSpecials() {
    await this.click(home.specialsLink);
    await expect(this.page).toHaveURL(/product\/special/);
  }

  // The currency links sit in a hidden drop-down, so the link address is opened directly
  async changeCurrency(code) {
    const href = await this.page.locator(home.currencyLink(code)).first().getAttribute('href');
    await this.goto(href);
  }

  async openFirstProduct() {
    await this.click(home.productNames);
  }

  async expectCartSummary(text) {
    const pattern = text.trim().split(/\s+/).map(escapeRegExp).join('\\s*');
    await expect(this.page.locator(home.cartSummary).first()).toContainText(new RegExp(pattern, 'i'));
  }

  async expectCartTotal(expectedTotal) {
    await expect
      .poll(async () => parsePrice(await this.getInnerText(home.cartSummary)))
      .toBeCloseTo(expectedTotal, 2);
  }
}

module.exports = HomePage;