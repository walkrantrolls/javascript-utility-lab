import test from 'node:test';
import assert from 'node:assert/strict';
import mergeData from './mergeData.js';

test('merges durations and equipment in first-seen user order', () => {
  const sessions = [
    { user: 8, duration: 50, equipment: ['bench'] },
    { user: 7, duration: 150, equipment: ['dumbbell'] },
    { user: 1, duration: 10, equipment: ['barbell'] },
    { user: 7, duration: 100, equipment: ['bike', 'kettlebell'] },
    { user: 7, duration: 200, equipment: ['bike'] },
    { user: 2, duration: 200, equipment: ['treadmill'] },
    { user: 2, duration: 200, equipment: ['bike'] },
  ];

  assert.deepEqual(mergeData(sessions), [
    { user: 8, duration: 50, equipment: ['bench'] },
    { user: 7, duration: 450, equipment: ['bike', 'dumbbell', 'kettlebell'] },
    { user: 1, duration: 10, equipment: ['barbell'] },
    { user: 2, duration: 400, equipment: ['bike', 'treadmill'] },
  ]);
});

test('returns an empty array for no sessions', () => {
  assert.deepEqual(mergeData([]), []);
});

test('deduplicates and sorts equipment within and across sessions', () => {
  assert.deepEqual(mergeData([
    { user: 3, duration: 0, equipment: ['treadmill', 'bike', 'bike'] },
    { user: 3, duration: 15, equipment: ['bench', 'bike'] },
  ]), [{ user: 3, duration: 15, equipment: ['bench', 'bike', 'treadmill'] }]);
});

test('keeps users in insertion order even when IDs are numeric', () => {
  assert.deepEqual(mergeData([
    { user: 9, duration: 5, equipment: [] },
    { user: 1, duration: 8, equipment: [] },
    { user: 9, duration: 2, equipment: [] },
  ]), [
    { user: 9, duration: 7, equipment: [] },
    { user: 1, duration: 8, equipment: [] },
  ]);
});

test('does not mutate or reuse input objects or equipment arrays', () => {
  const sessions = [
    Object.freeze({ user: 1, duration: 10, equipment: Object.freeze(['bike']) }),
    Object.freeze({ user: 1, duration: 20, equipment: Object.freeze(['bench']) }),
  ];
  Object.freeze(sessions);
  const result = mergeData(sessions);
  result[0].equipment.push('treadmill');
  assert.deepEqual(sessions[0], { user: 1, duration: 10, equipment: ['bike'] });
  assert.deepEqual(sessions[1], { user: 1, duration: 20, equipment: ['bench'] });
  assert.notEqual(result[0], sessions[0]);
});
