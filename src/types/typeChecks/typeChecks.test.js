import assert from 'node:assert/strict';
import test from 'node:test';
import { isBoolean, isNumber, isNull, isString, isSymbol, isUndefined } from './typeChecks.js';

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
