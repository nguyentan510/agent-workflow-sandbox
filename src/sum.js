import { add } from './add.js';

export function sum(numbers) {
  return numbers.reduce((acc, n) => add(acc, n), 0);
}
