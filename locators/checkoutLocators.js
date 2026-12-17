module.exports = {
  shippingMethod: 'input[name="shipping_method"]',
  paymentMethod: 'input[name="payment_method"]',
  continueButton: 'button:has-text("Continue")',
  confirmButton: '#checkout_btn',
  summary: '.contentpanel',
  summaryRow: (name) => `.contentpanel tr:has-text("${name.replace(/"/g, '\\"')}")`,
};