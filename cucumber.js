const common = {
  require: ['support/**/*.js', 'stepdefinitions/**/*.js'],
  format: ['allure-cucumberjs/reporter', 'progress-bar'],
  formatOptions: { resultsDir: 'allure-results' },
  publishQuiet: true,
};

module.exports = {
  default: { ...common },                  // sequential run
  parallel: { ...common, parallel: 3 },    // parallel run with 3 workers

};