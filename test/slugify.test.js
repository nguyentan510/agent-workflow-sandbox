import test from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/slugify.js';

test('tiếng Việt cơ bản', () => {
  assert.equal(slugify('Xin chào Việt Nam'), 'xin-chao-viet-nam');
});
test('đ và Đ thành d', () => {
  assert.equal(slugify('Đường đi'), 'duong-di');
});
test('bỏ dấu câu, không gạch đầu/cuối/lặp', () => {
  assert.equal(slugify('  --Xin, chào!!  Việt...Nam?-- '), 'xin-chao-viet-nam');
});
