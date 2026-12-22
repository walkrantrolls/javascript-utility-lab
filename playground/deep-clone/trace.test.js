import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCloneSteps } from './trace.js';
import deepClone from '../../src/objects/deepClone/deepClone.js';

test('shows nested visits in order and finishes with the cloned value', () => {
  const source = { settings: { email: true }, tags: ['news'] };
  const steps = buildCloneSteps(source);
  assert.deepEqual(steps.map((step) => step.path), [
    '$', '$["settings"]', '$["settings"]["email"]', '$["settings"]',
    '$["tags"]', '$["tags"][0]', '$["tags"]', '$',
  ]);
  assert.deepEqual(JSON.parse(steps[0].output), {});
  assert.deepEqual(JSON.parse(steps.at(-1).output), deepClone(source));
  assert.deepEqual(source, { settings: { email: true }, tags: ['news'] });
});

test('handles primitives and empty containers', () => {
  assert.equal(buildCloneSteps(null)[0].output, 'null');
  assert.equal(buildCloneSteps([]).at(-1).output, '[]');
  assert.equal(buildCloneSteps({}).at(-1).output, '{}');
});

test('limits large or deeply nested walkthroughs and rejects prototype keys', () => {
  assert.throws(() => buildCloneSteps(Array.from({ length: 101 }, () => 1)), /smaller/);
  let nested = 1;
  for (let i = 0; i < 22; i++) nested = [nested];
  assert.throws(() => buildCloneSteps(nested), /smaller/);
  assert.throws(() => buildCloneSteps(JSON.parse('{"__proto__":{}}')), /__proto__/);
});
