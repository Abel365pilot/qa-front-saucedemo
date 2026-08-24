require('dotenv').config({ quiet: true });

const rawParallel = process.env.CUCUMBER_PARALLEL ?? '1';

if (!/^\d+$/.test(rawParallel)) {
  throw new Error('CUCUMBER_PARALLEL debe ser un entero mayor o igual a 1.');
}

const parallel = Number(rawParallel);
if (!Number.isSafeInteger(parallel) || parallel < 1) {
  throw new Error('CUCUMBER_PARALLEL debe ser un entero seguro mayor o igual a 1.');
}

module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: [
      'dist/src/support/**/*.js',
      'dist/src/step-definitions/**/*.js'
    ],
    format: [
      'progress',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
      'junit:reports/cucumber-report.xml'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    parallel,
    retry: 0,
    strict: true
  }
};
