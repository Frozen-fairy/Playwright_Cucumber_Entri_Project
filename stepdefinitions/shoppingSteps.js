const { When, Then } = require('@cucumber/cucumber');
const expect = require('../support/expect');
const messages = require('../testdata/messages.json');

When('I search for the {string} value from the test data', async function (key) {
  await this.home.search(this.data[key]);
});

Then('I should see the search results with products', async function () {
  await this.home.expectResults();
});

Then('I should see the {string} message on the search page', async function (key) {
  await this.home.expectNoResult(messages[key]);
});

When('I open the {string} menu from the test data', async function (key) {
  await this.home.openMenu(this.data[key]);
});

When('I open the {string} sub menu under the {string} menu from the test data', async function (subKey, menuKey) {
  await this.home.openSubMenu(this.data[menuKey], this.data[subKey]);
});

When('I open the Specials page', async function () {
  await this.home.openSpecials();
});

When('I change the currency to the {string} value from the test data', async function (key) {
  await this.home.changeCurrency(this.data[key]);
});

// Opens the first product and retrieves its name and price
When('I open the first product on the page', async function () {
  await this.home.openFirstProduct();
  this.product = await this.productPage.getDetails();
  this.quantity = this.product.quantity;
  this.log(`Product: ${this.product.name}, Price: ${this.product.price}`);
});

When('I set the product quantity to the {string} value from the test data', async function (key) {
  this.quantity = Number(this.data[key]);
  await this.productPage.setQuantity(this.quantity);
});

Then('the product price should contain the {string} symbol from the test data', async function (key) {
  expect(this.product.price).toContain(this.data[key]);
});

When('I add the product to the cart', async function () {
  await this.productPage.addToCart();
  this.products.push({ ...this.product, quantity: this.quantity });
});