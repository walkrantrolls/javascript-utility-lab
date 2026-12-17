# Type checks

## 1. Problem statement

Code processing mixed JavaScript values needs to distinguish primitives, arrays, functions, and plain objects before choosing how to handle them.

## 2. Conceptual explanation

`typeof` identifies boolean, number, string, symbol, and function values. Strict equality identifies `null` and `undefined`. `Array.isArray` identifies arrays. The object check includes functions and arrays, while the plain object check inspects the immediate prototype.

## 3. Implementation

[`typeChecks.js`](../../src/types/typeChecks/typeChecks.js) exports `isBoolean`, `isNumber`, `isNull`, `isString`, `isSymbol`, `isUndefined`, `isArray`, `isFunction`, `isObject`, and `isPlainObject`. Each accepts any value and returns a boolean.

## 4. Step-by-step execution

For `isPlainObject(Object.create(null))`, the value passes the non-null object check. `Object.getPrototypeOf` returns `null`, so the function returns `true`. For `isPlainObject([])`, the prototype is `Array.prototype`, so the function returns `false`.

For `isNumber(NaN)`, `typeof NaN` is `'number'`, so the comparison returns `true`.

## 5. Edge cases

- `NaN`, infinities, and negative zero are numbers.
- `typeof null` is `'object'`, so `isNull` uses strict equality and `isObject` excludes null.
- Functions and arrays satisfy `isObject`. Functions do not satisfy `isPlainObject`.
- A plain object has `Object.prototype` or `null` as its immediate prototype. An instance with a custom prototype does not qualify.
- Objects from another realm have a different `Object.prototype` and do not pass this plain object check. Null prototype objects still pass.
- Boxed primitives are objects, not their corresponding primitives. A proxy can throw during prototype inspection.

## 6. Unit tests

[`typeChecks.test.js`](../../src/types/typeChecks/typeChecks.test.js) covers matching and nonmatching values, including NaN, boxed primitives, functions, arrays, and objects with different prototypes. Run `npm test` from the repository root.

## 7. Real-world demonstration

The [playground](../../playground/type-checks/index.html) lets you select a value and inspect every predicate result. The [runnable example](../../examples/types/type-checks/inspect-value.js) shows how a caller can choose a processing path based on a value's type.

## 8. Complexity analysis

Each check performs a constant amount of work and uses O(1) additional space for ordinary values. A proxy's prototype trap may perform additional work or throw.
