const BasePage = require('./BasePage');
const expect = require('../support/expect');
const product = require('../locators/productLocators');

class ProductPage extends BasePage {
  // Retrieves the name with textContent() and the price with innerText()
  async getDetails() {
    const name = await this.getText(product.name);
    const price = await this.getInnerText(product.price);
    const quantity = Number(await this.page.locator(product.quantity).inputValue());
    return { name, price, quantity };
  }

  async setQuantity(quantity) {
    await this.fill(product.quantity, String(quantity));
  }

  // Some products need an option (colour, size) before they can be added
  async selectOptionsIfAvailable() {
    const selects = this.page.locator(product.optionSelects);
    for (let i = 0; i < (await selects.count()); i++) {
      if ((await selects.nth(i).locator('option').count()) > 1) {
        await selects.nth(i).selectOption({ index: 1 });
      }
    }
    const radios = this.page.locator(product.optionRadios);
    if ((await radios.count()) > 0) {
      await radios.first().check();
    }
  }

  async addToCart() {
    await this.selectOptionsIfAvailable();
    await this.click(product.addToCart);
    await expect(this.page).toHaveURL(/checkout\/cart/);
  }
}

module.exports = ProductPage;