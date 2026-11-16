'use strict';

// One version, in package.json. The status bar, README and CHANGELOG must show the same number.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const { version } = JSON.parse(read('package.json'));

test('package.json has a semantic version', () => {
  assert.match(version, /^\d+\.\d+\.\d+$/);
});

test('the status bar shows the version', () => {
  const m = read('index.html').match(/id="appVersion">v([^<]+)</);
  assert.equal(m && m[1], version);
});

test('README and CHANGELOG show the version', () => {
  assert.ok(read('README.md').includes(`Version: **${version}**`), 'README version line');
  assert.ok(read('README.md').includes(`What's new in ${version}`), 'README What\'s new');
  const newest = read('CHANGELOG.md').match(/^## (\d+\.\d+\.\d+)/m);
  assert.equal(newest && newest[1], version, 'newest CHANGELOG section');
});
