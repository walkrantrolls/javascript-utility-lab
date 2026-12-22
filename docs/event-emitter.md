# EventEmitter

## 1. Problem statement

An upload can publish progress while a progress bar and a logger subscribe independently. Each consumer can unsubscribe without affecting the other consumers.

## 2. Conceptual explanation

An emitter decouples a producer from its consumers. The producer emits a named event with arguments. Consumers register callbacks for that name and receive the arguments synchronously in registration order.

## 3. Implementation and architecture

The [class](../src/events/eventEmitter/eventEmitter.js) owns an `events` Map per instance. Each key is an event name and each value is an array of listener functions.

```text
Upload producer
      |
      | emit("progress", 50)
      v
EventEmitter instance
  events: Map
    "progress" -> [progressBar, logger]
    "complete" -> [notification]
      |
      +--> progressBar(50)
      +--> logger(50)
```

- **Storage** — A Map groups callbacks by event name. Arrays preserve insertion order and allow the same function to be registered more than once. Each emitter creates its own Map.
- **Registration** — `on(name, listener)` creates an array when needed and appends the callback. It returns the emitter for chaining.
- **Dispatch** — `emit(name, ...args)` reads the array and invokes each listener with `listener.apply(this, args)`. The emitter is the callback's `this` value. Callbacks run synchronously.
- **Removal** — `off(name, listener)` uses `lastIndexOf` to find the most recent matching registration by function identity. It removes one entry with `splice` and deletes the Map key when the array becomes empty. It returns the emitter.

`emit` returns `true` when it invokes listeners and `false` when the event has no listeners.

## 4. Step-by-step execution

1. Register a progress bar and a logger with `on('progress', listener)`.
2. The Map holds `"progress" → [progressBar, logger]`.
3. Emit `emit('progress', 50)`. The bar receives 50, followed by the logger.
4. Call `off('progress', logger)`. The remaining array contains only the bar.
5. Emit again. Only the bar receives the update.

## 5. Edge cases

- Duplicate registrations are invoked separately. One `off` removes the last matching registration.
- Removing an unknown listener or event leaves the registry unchanged.
- Separate emitters never share their Maps.
- Listener exceptions propagate to the caller and stop the current dispatch.
- Dispatch iterates the live array. Adding or removing listeners during a callback can affect the current iteration.
- An unknown event returns `false` without invoking any callbacks.

## 6. Unit tests

The [tests](../src/events/eventEmitter/eventEmitter.test.js) cover order, arguments, duplicates, context, chaining, isolation, errors, and removal. The suite also checks the return value for unknown events. Run `npm test`.

## 7. Real-world demonstration

The [playground](../playground/event-emitter/index.html) starts with a doorbell and a shopping cart. Ring the bell to update the display and send a phone notification. Add an apple to update the cart and create a receipt entry. Turn off the second listener in either example and repeat the action to see only the first listener run. Each example includes a code snippet. The upload demo also lets you register duplicate loggers and switch between independent emitters. Run the [example](../examples/events/eventEmitter/upload-progress.js) with Node.

## 8. Complexity analysis

Registration is expected O(1) amortized. Emission takes O(l) for l listeners on the event. Removal takes O(l) to search and shift the array. Storage is O(e + l) for e event names and l total registrations.
