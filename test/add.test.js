import test from 'node:test';
import assert from 'node:assert/strict';
import { add } from '../src/add.js';

test('cộng hai số', () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-1, 1), 0);
});

test('ném TypeError với đối số không hợp lệ', () => {
  assert.throws(() => add('2', 3), TypeError);
  assert.throws(() => add(NaN, 1), TypeError);
  assert.throws(() => add(1, Infinity), TypeError);
  assert.throws(() => add(undefined, 1), TypeError);
});
