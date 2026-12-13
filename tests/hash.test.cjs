const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { webcrypto, createHash } = require('node:crypto');
const { TextEncoder } = require('node:util');
const html = fs.readFileSync(path.join(__dirname, '../hash-generator.html'), 'utf8');
const core = html.split('// Core hash functions')[1].split('// Browser interface')[0];
const context = vm.createContext({ crypto: webcrypto, TextEncoder });
vm.runInContext(core, context);
const {sha256, verifyHash} = context;
const abc = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
test('known abc vector', async () => assert.equal(await sha256('abc'), abc));
test('empty vector', async () => assert.equal(await sha256(''), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'));
test('Unicode', async () => {
    const text = 'नमस्ते café 😀';
    assert.equal(await sha256(text), createHash('sha256').update(text).digest('hex'));
});
test('binary bytes', async () => {
    const bytes = new Uint8Array([0,255,128,10]);
    assert.equal(await sha256(bytes), createHash('sha256').update(bytes).digest('hex'));
    assert.equal(await sha256(bytes.buffer), await sha256(bytes));
});
test('whitespace changes digest', async () => assert.notEqual(await sha256('abc '), abc));
test('hexadecimal digest', async () => assert.match(await sha256('test'), /^[0-9a-f]{64}$/));
test('matching checksum', () => assert.equal(verifyHash(abc, abc), true));
test('case-insensitive and trimmed checksum', () => assert.equal(verifyHash(abc, ' '+abc.toUpperCase()+' '), true));
test('mismatched checksum', () => assert.equal(verifyHash(abc, '0'.repeat(64)), false));
test('reject invalid checksum', () => {
    for (const value of ['', 'abc', 'g'.repeat(64)]) assert.throws(() => verifyHash(abc, value));
});
test('missing Web Crypto', async () => assert.rejects(sha256('abc', null)));
