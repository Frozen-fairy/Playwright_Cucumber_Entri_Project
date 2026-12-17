const BasePage = require('./BasePage');
const expect = require('../support/expect');
const checkout = require('../locators/checkoutLocators');

class CheckoutPage extends BasePage {
  // Selects shipping and payment (if shown) and reaches the Confirm Order page
  async proceedToConfirmation() {
    const confirm = this.page.locator(checkout.confirmButton);
    const next = this.page.locator(checkout.continueButton).first();
    await expect(confirm.or(next).first()).toBeVisible();

    if (!(await confirm.isVisible())) {
      const shipping = this.page.locator(checkout.shippingMethod);
      const payment = this.page.locator(checkout.paymentMethod);
      if ((await shipping.count()) > 0) await shipping.first().check();
      if ((await payment.count()) > 0) await payment.first().check();
      await next.click();
    }
    await expect(confirm).toBeVisible();
  }

  async expectSummary(name, quantity) {
    const row = this.page.locator(checkout.summaryRow(name)).first();
    await expect(row).toBeVisible();
    // The quantity must appear as a separate number, not inside a price
    await expect(row).toContainText(new RegExp(`(?<![\\d.$€£])${quantity}(?![\\d.])`));
  }

  async expectSymbol(symbol) {
    await expect(this.page.locator(checkout.summary)).toContainText(symbol);
  }

  async confirmOrder() {
    await this.click(checkout.confirmButton);
    await expect(this.page).toHaveURL(/checkout\/success/);
  }
}

module.exports = CheckoutPage;