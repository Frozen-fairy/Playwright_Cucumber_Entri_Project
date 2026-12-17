const escape = (text) => text.replace(/"/g, '\\"');
const row = (name) => `tr:has(> td:nth-child(6)):has(> td > a[href*="product/product"]:has-text("${escape(name)}"))`;

module.exports = {
  url: '/index.php?rt=checkout/cart',
  row,
  quantityInput: (name) => `${row(name)} input[name^="quantity"]`,
  linePrice: (name) => `${row(name)} > td:nth-child(4)`,
  lineTotal: (name) => `${row(name)} > td:nth-child(6)`,
  removeLink: (name) => `${row(name)} a[href*="remove"]`,
  anyRemoveLink: '.contentpanel a[href*="remove"]',
  updateButton: '#cart_update',
  checkoutButton: '#cart_checkout1',
  subTotal: '#totals_table tr:has-text("Sub-Total") td:last-child',
};