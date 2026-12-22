# EventEmitter

## 1. Problem statement

An upload can publish progress while a progress bar and a logger subscribe independently. Each consumer should be able to unsubscribe without affecting the others.

## 2. Conceptual explanation

An emitter owns a map from event names to ordered listener arrays. Each registration adds a callback, including duplicates. Separate instances own separate maps.

## 3. Implementation

The [supplied class](../src/events/eventEmitter/eventEmitter.js) exposes `on`, `off`, and `emit`. Both subscription methods return the instance. Listeners receive the emitted arguments and the emitter as `this`.

The supplied implementation has two known issues. `off` calls `getLastIndexOf`, which is not a JavaScript array method, so removing from an existing event throws. `emit` returns `true` for an unknown event. The source is preserved as requested.

## 4. Step-by-step execution

1. Register a progress bar listener with `on('progress', listener)`.
2. Register a logger on the same event.
3. Emit a percentage. Both callbacks run in registration order.
4. Attempt to remove the logger with `off`. In the supplied implementation this throws a TypeError.

## 5. Edge cases

Duplicate listeners are stored separately. Unknown event names have no callbacks. Listener exceptions propagate to the caller. Modifying the listener array during emission can affect the current iteration.

## 6. Unit tests

The [tests](../src/events/eventEmitter/eventEmitter.test.js) cover order, arguments, duplicates, context, chaining, isolation and errors. Two TODO tests record the unmet removal and return-value requirements. Run `npm test` to see them.

## 7. Real-world demonstration

The [upload playground](../playground/event-emitter/index.html) lets you emit progress, register another logger, and attempt to remove it. Switch between two emitters to observe isolation. Run the [example](../examples/events/eventEmitter/upload-progress.js) with Node.

## 8. Complexity analysis

Registration is expected O(1). Emission takes O(l) for l listeners. Listener storage is O(e + l) for e event names and l total registrations. A working last-match removal would take O(l).
