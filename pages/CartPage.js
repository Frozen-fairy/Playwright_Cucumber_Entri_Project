const BasePage = require('./BasePage');
const expect = require('../support/expect');
const cart = require('../locators/cartLocators');
const { parsePrice } = require('../utils/dataHelper');

class CartPage extends BasePage {
  async open() {
    await this.goto(cart.url);
  }

  // Removes everything left in the cart by an earlier run
  async clear() {
    await this.open();
    const removeLinks = this.page.locator(cart.anyRemoveLink);
    let count = await removeLinks.count();
    while (count > 0) {
      await removeLinks.first().click();
      await expect(removeLinks).toHaveCount(count - 1);
      count -= 1;
    }
  }

  async expectProduct(name, quantity) {
    await expect(this.page.locator(cart.row(name))).toBeVisible();
    await expect(this.page.locator(cart.quantityInput(name))).toHaveValue(String(quantity));
  }

  async expectLinePrice(name, expectedPriceText) {
    const actual = parsePrice(await this.getInnerText(cart.linePrice(name)));
    expect(actual).toBeCloseTo(parsePrice(expectedPriceText), 2);
  }

  async expectLinePriceContains(name, symbol) {
    await expect(this.page.locator(cart.linePrice(name)).first()).toContainText(symbol);
  }

  async updateQuantity(name, quantity) {
    await this.fill(cart.quantityInput(name), String(quantity));
    await this.click(cart.updateButton);
  }

  async expectLineTotal(name, expectedTotal) {
    await expect
      .poll(async () => parsePrice(await this.getInnerText(cart.lineTotal(name))))
      .toBeCloseTo(expectedTotal, 2);
  }

  async expectSubTotal(expectedTotal) {
    await expect
      .poll(async () => parsePrice(await this.getInnerText(cart.subTotal)))
      .toBeCloseTo(expectedTotal, 2);
  }

  async remove(name) {
    await this.click(cart.removeLink(name));
    await expect(this.page.locator(cart.row(name))).toHaveCount(0);
  }

  async checkout() {
    await this.click(cart.checkoutButton);    
    await expect(this.page).toHaveURL(/checkout\/(shipping|payment|confirm)|account\/login/);
  }
}

module.exports = CartPage;