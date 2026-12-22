# Deep clone

## 1. Problem statement

An editor needs a draft of saved JSON data. Editing a nested field in the draft must leave the saved data unchanged.

## 2. Conceptual explanation

A shallow copy shares nested references. A deep clone creates a new array or object at each level and recursively copies its contents. Primitive values are returned directly.

## 3. Implementation

The [source](../src/objects/deepClone/deepClone.js) returns primitives immediately, maps arrays through `deepClone`, and recursively assigns object properties to a new object. The default export accepts JSON-serializable values without cycles.

## 4. Step-by-step execution

For `{ settings: { email: true }, tags: ["news"] }`:

1. Create a new root object.
2. Visit `settings` and create a new object.
3. Return the primitive `true` unchanged.
4. Visit `tags` and create a new array using `map`.
5. Return the new root with independent nested containers.

## 5. Edge cases

- `null`, booleans, numbers and strings are returned directly.
- Empty arrays and objects produce new empty containers.
- Cycles and special objects such as Date, RegExp, Map and Set are outside the supported input scope.
- The supplied implementation uses ordinary property assignment. An own `__proto__` key in parsed JSON can affect the clone's prototype instead of being copied as an own property. Avoid such keys with this implementation.

## 6. Unit tests

The [co-located tests](../src/objects/deepClone/deepClone.test.js) cover primitives, nested arrays and objects, empty containers, and independent edits. Run `npm test`.

## 7. Real-world demonstration

The [draft editor playground](../playground/deep-clone/index.html) clones a saved profile and lets you toggle a nested draft setting. The original remains visible for comparison. Select **Next Step** to inspect each recursive visit and the partially built copy. Restart to replay the trace. The walkthrough supports up to 100 values and 20 nesting levels and excludes `__proto__` keys. A [runnable example](../examples/objects/deepClone/editor-draft.js) demonstrates the same pattern.

## 8. Complexity analysis

For n visited values, the traversal takes O(n) time and O(n) space for the copied data. Recursive calls use O(d) stack space for nesting depth d.
