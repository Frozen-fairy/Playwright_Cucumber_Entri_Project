const { When, Then } = require('@cucumber/cucumber');
const common = require('../locators/commonLocators');
const messages = require('../testdata/messages.json');
const { parsePrice } = require('../utils/dataHelper');

const lineAmount = (item) => parsePrice(item.price) * item.quantity;
const sumOf = (items) => items.reduce((total, item) => total + lineAmount(item), 0);

// Verify popup
Then('I should see the {string} success popup', async function (key) {
  const popup = this.page.locator(common.successAlert);
  if (await popup.count()) {
    await this.cart.verifyPopup(common.successAlert, messages[key]);
    return;
  }
  const addedProduct = this.products[this.products.length - 1];
  await this.cart.expectProduct(addedProduct.name, addedProduct.quantity);
});

When('I open the cart page', async function () {
  await this.cart.open();
});

When('I empty the cart if it has items', async function () {
  await this.cart.clear();
});

Then('the cart should list all the added products with their quantities', async function () {
  for (const item of this.products) {
    await this.cart.expectProduct(item.name, item.quantity);
  }
});

Then('the cart price of product {int} should match the product page price', async function (number) {
  const item = this.products[number - 1];
  await this.cart.expectLinePrice(item.name, item.price);
});

Then('the cart price of product {int} should contain the {string} symbol from the test data', async function (number, key) {
  await this.cart.expectLinePriceContains(this.products[number - 1].name, this.data[key]);
});

When('I update the quantity of product {int} to the {string} value from the test data', async function (number, key) {
  const item = this.products[number - 1];
  item.quantity = Number(this.data[key]);
  await this.cart.updateQuantity(item.name, item.quantity);
});

Then('the line total of product {int} should be price multiplied by quantity', async function (number) {
  const item = this.products[number - 1];
  await this.cart.expectLineTotal(item.name, lineAmount(item));
});

Then('the cart sub-total should equal the sum of all line totals', async function () {
  await this.cart.expectSubTotal(sumOf(this.products));
});

When('I remove product {int} from the cart', async function (number) {
  const item = this.products[number - 1];
  await this.cart.remove(item.name);
  this.products.splice(number - 1, 1);
});

When('I proceed to checkout', async function () {
  await this.cart.checkout();
});

Then('the header cart summary should show the {string} text from the test data', async function (key) {
  await this.home.expectCartSummary(this.data[key]);
});

Then('the header cart summary should show the total of the added products', async function () {
  await this.home.expectCartTotal(sumOf(this.products));
});