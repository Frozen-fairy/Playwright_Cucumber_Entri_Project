module.exports = {
  searchBox: '#filter_keyword',
  searchButton: '.button-in-search',
  productNames: 'a.prdocutname',
  specialsLink: 'a[href*="product/special"]',
  cartSummary: 'a.dropdown-toggle[href*="checkout/cart"]',
  menuLink: (name) => `#categorymenu a:text-is("${name}")`,
  currencyLink: (code) => `a[href*="currency=${code}"]`,
};