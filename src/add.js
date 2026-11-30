export function add(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b) || typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('add: đối số phải là số hữu hạn');
  }
  return a + b;
}
