import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isArray, isBoolean, isFunction, isNull, isNumber, isObject, isPlainObject,
  isString, isSymbol, isUndefined,
} from './typeChecks.js';

const cases = [
  ['isBoolean', isBoolean, [true, false], [0, 'true', null, undefined, new Boolean(false)]],
  ['isNumber', isNumber, [0, -0, 42, NaN, Infinity, -Infinity], ['42', 1n, null, new Number(42)]],
  ['isNull', isNull, [null], [undefined, false, 0, 'null', {}]],
  ['isString', isString, ['', 'hello'], [0, false, null, undefined, new String('hello')]],
  ['isSymbol', isSymbol, [Symbol(), Symbol('id')], ['symbol', 1, null, Object(Symbol('id'))]],
  ['isUndefined', isUndefined, [undefined], [null, false, 0, 'undefined', {}]],
];

for (const [name, check, accepted, rejected] of cases) {
  test(`${name} recognizes only its intended values`, () => {
    for (const value of accepted) assert.equal(check(value), true);
    for (const value of rejected) assert.equal(check(value), false);
  });
}

test('isArray recognizes arrays only', () => {
  for (const value of [[], [1, 2], new Array(3)]) assert.equal(isArray(value), true);
  for (const value of [null, undefined, {}, '[]', () => {}]) assert.equal(isArray(value), false);
});

test('isFunction recognizes functions including classes', () => {
  for (const value of [() => {}, function example() {}, class Example {}]) {
    assert.equal(isFunction(value), true);
  }
  for (const value of [null, undefined, {}, [], 'function']) assert.equal(isFunction(value), false);
});

test('isObject includes functions and arrays but excludes null and primitives', () => {
  for (const value of [{}, [], () => {}, new Date(0), Object.create(null), new Number(1)]) {
    assert.equal(isObject(value), true);
  }
  for (const value of [null, undefined, false, 0, NaN, '', 1n, Symbol()]) {
    assert.equal(isObject(value), false);
  }
});

test('isPlainObject checks the immediate prototype', () => {
  for (const value of [{}, { name: 'Ada' }, Object.create(null), Object.create(Object.prototype)]) {
    assert.equal(isPlainObject(value), true);
  }
  for (const value of [null, undefined, [], () => {}, new Date(0), /x/, new Number(1), Object.create({})]) {
    assert.equal(isPlainObject(value), false);
  }
});
