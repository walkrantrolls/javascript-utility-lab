# mergeData

## 1. Problem statement

Gym sessions arrive as separate records. Produce one activity summary per user, adding session durations and collecting distinct equipment in alphabetical order. Keep users in the order of their first appearance and leave the input unchanged.

## 2. Conceptual explanation

A `Map` associates each user ID with a running summary. A `Set` inside each summary records equipment once. Map iteration preserves insertion order, so later sessions update the original user's position.

## 3. Implementation

The [source](../../src/array/mergeData/mergeData.js) builds the map, adds durations and equipment, then converts its values into new objects with sorted equipment arrays. The supplied implementation expects an array of sessions with numeric user IDs and durations and arrays of strings for equipment.

## 4. Step-by-step execution

1. Read the session's user, duration and equipment.
2. Create a summary with zero duration and an empty set if this is the first session for that user.
3. Add the duration and each equipment item to the summary.
4. After all sessions, visit summaries in insertion order and sort each equipment array.

For user 7, durations 150, 100 and 200 become 450. The repeated bike appears once alongside dumbbell and kettlebell.

## 5. Edge cases

- Empty input returns an empty array.
- A user with no equipment still receives a summary.
- Duplicate equipment within or across sessions is deduplicated.
- Numeric user IDs retain first-seen order.
- The function creates new result objects and arrays. It does not validate malformed sessions.

## 6. Unit tests

The [co-located tests](../../src/array/mergeData/mergeData.test.js) cover the supplied example, empty input, ordering, duplicate equipment and input immutability. Run `npm test`.

## 7. Real-world demonstration

Open the [interactive gym session demo](../../playground/merge-data/index.html) to edit sessions and compare summaries. Run the [standalone example](../../examples/array/mergeData/gym-sessions.js) with `node examples/array/mergeData/gym-sessions.js`.

## 8. Complexity analysis

For n sessions, e equipment entries and kᵢ distinct equipment items for user i, expected time is O(n + e + Σ kᵢ log kᵢ), assuming constant-time map and set operations. Auxiliary storage is O(u + Σ kᵢ) for u users and their distinct equipment, including the output.
