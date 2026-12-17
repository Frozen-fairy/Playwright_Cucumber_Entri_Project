const { BeforeAll, AfterAll, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

const HomePage = require('../pages/HomePage');
const AccountPage = require('../pages/AccountPage');
const ProductPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

const runtime = require('./runtime');
const { buildUser } = require('../utils/dataHelper');
const users = require('../testdata/users.json');
const shopping = require('../testdata/shopping.json');
const messages = require('../testdata/messages.json');

const BASE_URL = 'https://automationteststore.com/';
let browser;

setDefaultTimeout(90 * 1000);

BeforeAll(async function () {
  // Headless by default. Set HEADED=true to watch the browser.
  browser = await chromium.launch({ headless: process.env.HEADED !== 'true' });

  // Creates the account used by the "existing account" scenarios (once for each worker)
  const context = await browser.newContext({ baseURL: BASE_URL });
  const page = await context.newPage();
  const account = new AccountPage(page);
  const user = buildUser(users.newUser);

  await new HomePage(page).open();
  await account.register(user);
  await account.verifyHeader(messages.accountCreated);
  runtime.sharedUser = user;
  await context.close();
});

Before(async function ({ pickle }) {
  this.context = await browser.newContext({
    baseURL: BASE_URL,
    viewport: { width: 1366, height: 768 },
  });
  this.page = await this.context.newPage();

  // Browser pop-up dialogs (alert, confirm) are read and accepted automatically
  this.page.on('dialog', async (dialog) => {
    this.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });

  this.home = new HomePage(this.page);
  this.account = new AccountPage(this.page);
  this.productPage = new ProductPage(this.page);
  this.cart = new CartPage(this.page);
  this.checkout = new CheckoutPage(this.page);

  // Test data is picked by the scenario tag, for example @TC_E2E02
  const idTag = pickle.tags.map((tag) => tag.name).find((name) => name.startsWith('@TC_'));
  this.data = idTag ? shopping[idTag.substring(1)] || {} : {};
  this.products = [];
});

After(async function () {
  try {
    // Screenshot as evidence, attached to the Allure report
    const image = await this.page.screenshot({ fullPage: true });
    this.attach(image, 'image/png');
  } catch (error) {
    this.log(`Screenshot not taken: ${error.message}`);
  }
  await this.page.close();
  await this.context.close();
});

AfterAll(async function () {
  await browser.close();
});