'use strict';
const assert = require('node:assert/strict');
const { detect, resolve } = require('../site/language.js');
for (const language of ['zh', 'zh-TW', 'zh-HK', 'zh-CN', 'zh-Hant', 'zh-Hans']) {
  assert.equal(detect([language], 'en-US'), 'zh', language);
}
for (const language of ['en-US', 'ja-JP', 'ko', 'fr']) {
  assert.equal(detect([language], 'zh-TW'), 'en', language);
}
assert.equal(detect(['en-US', 'zh-TW'], 'en-US'), 'zh');
assert.equal(detect([], 'zh-TW'), 'zh');
assert.equal(detect(undefined, 'ja-JP'), 'en');
assert.equal(resolve('en', ['zh-TW']), 'en');
assert.equal(resolve('zh', ['en-US']), 'zh');
assert.equal(resolve('invalid', ['ja-JP']), 'en');
console.log('Language selection: 14 assertions passed');
