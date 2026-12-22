# Function.prototype.myCall

## 1. Problem statement

A function may need to run with a particular object as its `this` value. Implement `myCall` on `Function.prototype` to invoke it with an explicit receiver and arguments.

## 2. Conceptual explanation

Methods can read data through `this`. `myCall` invokes a function immediately with the supplied receiver. Rest parameters collect the remaining arguments into an array.

## 3. Implementation

The [source](../../src/functions/myCall/myCall.js) adds `myCall` to `Function.prototype`. Inside the method, `this` is the target function. It delegates invocation to `this.apply(thisArg, argArray)` and returns the target's result.

The supplied implementation uses `apply`. It does not invoke the native `call` method. Importing the module changes the current realm's function prototype.

## 4. Step-by-step execution

For `greet.myCall({ name: 'Ada' }, 'Hello', '!')`:

1. The receiver is `{ name: 'Ada' }`.
2. Rest parameters collect `['Hello', '!']`.
3. `this.apply` invokes `greet` with the receiver and arguments.
4. The return value is passed back to the caller.

## 5. Edge cases

- With no extra arguments, the target receives an empty argument list.
- Strict target functions receive `null`, `undefined` and primitive receivers as supplied. Non-strict targets apply their usual receiver conversion.
- Exceptions from the target propagate.
- A target with an overridden or missing `apply` can behave differently from native `call`. This implementation is a learning example and does not reproduce every native edge case.
- Assignment creates an enumerable prototype property when it did not already exist.

## 6. Unit tests

The [co-located tests](../../src/functions/myCall/myCall.test.js) cover receivers, arguments, return values, empty arguments, strict receiver behavior and errors. Run `npm test`.

## 7. Real-world demonstration

The [playground](../../playground/my-call/index.html) lets you choose a user and greeting arguments, then compares a direct invocation with `myCall`. Run the [Node example](../../examples/functions/myCall/greeting.js) with Node.

## 8. Complexity analysis

Collecting and forwarding a arguments takes O(a) time and O(a) space for the argument array, excluding the target function's work.
