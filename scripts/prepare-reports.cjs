const { mkdirSync } = require('node:fs');
const { resolve } = require('node:path');

for (const directory of ['reports', 'screenshots', 'traces']) {
  mkdirSync(resolve(process.cwd(), directory), { recursive: true });
}
