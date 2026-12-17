// Adds a unique login name and e-mail, so registration never fails as "already exists"
function buildUser(template) {
  const suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return { ...template, loginName: `sibi${suffix}`, email: `sibi.kumar${suffix}@gmail.com` };
}

// "$29.50" -> 29.5 (takes the last number in the text)
function parsePrice(text) {
  const numbers = text.match(/\d+(?:,\d{3})*(?:\.\d+)?/g);
  return parseFloat(numbers[numbers.length - 1].replace(/,/g, ''));
}

module.exports = { buildUser, parsePrice };