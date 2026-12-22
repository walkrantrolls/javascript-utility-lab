import test from 'node:test';
import assert from 'node:assert/strict';
import deepClone from './deepClone.js';

test('returns JSON primitive values as-is', () => {
  for (const value of [null, true, false, 0, 42, '', 'hello']) {
    assert.equal(deepClone(value), value);
  }
});

test('copies nested arrays', () => {
  const source = [1, [2, [3]]];
  const copy = deepClone(source);
  assert.deepEqual(copy, source);
  assert.notEqual(copy, source);
  assert.notEqual(copy[1], source[1]);
  assert.notEqual(copy[1][1], source[1][1]);
});

test('copies nested objects and arrays', () => {
  const source = { profile: { name: 'Rae' }, tags: [{ label: 'new' }] };
  const copy = deepClone(source);
  assert.deepEqual(copy, source);
  assert.notEqual(copy.profile, source.profile);
  assert.notEqual(copy.tags, source.tags);
  assert.notEqual(copy.tags[0], source.tags[0]);
});

test('editing the clone leaves the original unchanged', () => {
  const source = { settings: { email: true }, tags: ['news'] };
  const copy = deepClone(source);
  copy.settings.email = false;
  copy.tags.push('updates');
  assert.deepEqual(source, { settings: { email: true }, tags: ['news'] });
});

test('editing the original leaves the clone unchanged', () => {
  const source = { items: [{ count: 1 }] };
  const copy = deepClone(source);
  source.items[0].count = 2;
  assert.equal(copy.items[0].count, 1);
});

test('copies empty arrays and objects', () => {
  const array = [];
  const object = {};
  assert.deepEqual(deepClone(array), array);
  assert.notEqual(deepClone(array), array);
  assert.deepEqual(deepClone(object), object);
  assert.notEqual(deepClone(object), object);
});

test('each clone has independent nested references', () => {
  const source = { nested: [{ value: 1 }] };
  const first = deepClone(source);
  const second = deepClone(source);
  first.nested[0].value = 2;
  assert.equal(second.nested[0].value, 1);
  assert.equal(source.nested[0].value, 1);
});
