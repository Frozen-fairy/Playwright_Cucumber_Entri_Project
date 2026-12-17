const { expect } = require('@playwright/test');

module.exports = expect.configure({ timeout: 15000 });