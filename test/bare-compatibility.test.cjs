const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { test } = require('node:test');
const { cases } = require('./vectors/blake3_test_vectors.json');

test('BLAKE3 returns its first digest on Bare', () => {
  const fixture = path.join(__dirname, 'fixtures', 'bare-compatibility.cjs');
  const { status, stderr, stdout, error } = spawnSync('bare', [fixture], {
    encoding: 'utf8',
    timeout: 15_000,
  });

  assert.ifError(error);
  assert.equal(status, 0, stderr);
  const expected = cases.find((vector) => vector.input_len === 0).hash.slice(0, 64);
  assert.equal(stdout.trim(), expected, 'Bare exited without returning the expected first digest');
});
