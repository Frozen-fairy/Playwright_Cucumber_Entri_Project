const { When, Then } = require('@cucumber/cucumber');

When('I select the shipping and payment methods', async function () {
  await this.checkout.proceedToConfirmation();
});

Then('the order summary should list all the added products with their quantities', async function () {
  for (const item of this.products) {
    await this.checkout.expectSummary(item.name, item.quantity);
  }
});

Then('the order summary should contain the {string} symbol from the test data', async function (key) {
  await this.checkout.expectSymbol(this.data[key]);
});

When('I confirm the order', async function () {
  await this.checkout.confirmOrder();
});

When('I open the order history', async function () {
  await this.account.openOrderHistory();
});

Then('the new order should be listed in the order history', async function () {
  await this.account.expectOrderListed();
});