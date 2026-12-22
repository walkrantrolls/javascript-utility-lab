import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import './myCall.js';

after(() => {
  delete Function.prototype.myCall;
});

test('binds the supplied receiver for the invocation', () => {
  function getName() { return this.name; }
  assert.equal(getName.myCall({ name: 'Ada' }), 'Ada');
  assert.equal(getName.myCall({ name: 'Ben' }), 'Ben');
});

test('forwards arguments in order and returns the result', () => {
  function total(first, second, third) { return this.base + first + second + third; }
  assert.equal(total.myCall({ base: 10 }, 1, 2, 3), 16);
});

test('supports calls without additional arguments', () => {
  function read() { return this.value; }
  assert.equal(read.myCall({ value: 42 }), 42);
});

test('passes null and undefined to strict functions', () => {
  function receiver() { return this; }
  assert.equal(receiver.myCall(null), null);
  assert.equal(receiver.myCall(undefined), undefined);
});

test('passes primitive receivers to strict functions', () => {
  function receiver() { return this; }
  assert.equal(receiver.myCall('hello'), 'hello');
});

test('propagates errors from the target function', () => {
  const error = new Error('failed');
  function fail() { throw error; }
  assert.throws(() => fail.myCall({}), (actual) => actual === error);
});
