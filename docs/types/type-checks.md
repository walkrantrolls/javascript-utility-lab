# Primitive type checks

## 1. Problem statement

Code that processes mixed JavaScript values often needs to distinguish primitives before choosing how to handle them.

## 2. Conceptual explanation

`typeof` identifies boolean, number, string, and symbol primitives. Strict equality identifies `null` and `undefined`. The checks return a boolean and do not coerce their input.

## 3. Implementation

[`typeChecks.js`](../../src/types/typeChecks/typeChecks.js) exports `isBoolean`, `isNumber`, `isNull`, `isString`, `isSymbol`, and `isUndefined`. Each accepts any value. The functions use `typeof` or strict equality.

## 4. Step-by-step execution

For `isNumber(NaN)`, JavaScript evaluates `typeof NaN` to `'number'`. The comparison succeeds and the function returns `true`. For `isNull(null)`, the strict equality comparison returns `true`.

## 5. Edge cases

- `NaN`, infinities, and negative zero are numbers.
- `typeof null` is `'object'`, so `isNull` uses strict equality.
- Boxed values such as `new String('hello')` are objects and fail the corresponding primitive check.
- BigInts, functions, arrays, and ordinary objects match none of these six checks.
- Calling `isUndefined()` returns `true` because an omitted argument is `undefined`.

## 6. Unit tests

[`typeChecks.test.js`](../../src/types/typeChecks/typeChecks.test.js) covers matching and nonmatching values for each predicate, including NaN and boxed primitives. Run `npm test` from the repository root.

## 7. Real-world demonstration

The [playground](../../playground/type-checks/index.html) lets you select a value and inspect the result of each predicate. The [runnable example](../../examples/types/type-checks/inspect-value.js) shows how a caller can choose a processing path based on a value's type.

## 8. Complexity analysis

Each predicate uses a single type or equality check. Time and additional space are O(1).
