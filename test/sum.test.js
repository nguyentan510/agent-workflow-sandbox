import test from 'node:test';
import assert from 'node:assert/strict';
import { sum } from '../src/sum.js';

test('cộng một mảng số', () => {
  assert.equal(sum([1, 2, 3]), 6);
  assert.equal(sum([-1, 1]), 0);
});

test('mảng rỗng trả 0', () => {
  assert.equal(sum([]), 0);
});

test('ném TypeError khi phần tử không hợp lệ', () => {
  assert.throws(() => sum([1, '2']), TypeError);
});
