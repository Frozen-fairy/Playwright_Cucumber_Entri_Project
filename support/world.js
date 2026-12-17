const { setWorldConstructor, World } = require('@cucumber/cucumber');

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.data = {};        // scenario data from shopping.json
    this.user = null;      // user used in this scenario
    this.product = null;   // product just opened
    this.quantity = 1;     // quantity chosen for that product
    this.products = [];    // products added to the cart in this scenario
  }
}

setWorldConstructor(CustomWorld);