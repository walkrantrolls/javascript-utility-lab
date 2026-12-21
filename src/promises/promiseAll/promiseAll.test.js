import test from 'node:test';
import assert from 'node:assert/strict';
import promiseAll, { promiseAll as namedPromiseAll } from './promiseAll.js';

test('promiseAll resolves values in input order', async () => {
  const result = await promiseAll([
    new Promise((resolve) => setTimeout(() => resolve('slow'), 15)),
    Promise.resolve('fast'),
    3,
  ]);
  assert.deepEqual(result, ['slow', 'fast', 3]);
});

test('promiseAll resolves empty iterables and rejects on a rejection', async () => {
  assert.deepEqual(await promiseAll([]), []);
  await assert.rejects(promiseAll([Promise.resolve(1), Promise.reject(new Error('offline'))]), /offline/);
});

test('promiseAll accepts general iterables and rejects non-iterables', async () => {
  assert.deepEqual(await promiseAll(new Set([Promise.resolve(1), 2])), [1, 2]);
  await assert.rejects(promiseAll(null), TypeError);
});

test('promiseAll fills sparse array holes with undefined', async () => {
  const input = new Array(4);
  input[1] = Promise.resolve('ready');
  input[3] = 42;

  assert.deepEqual(await promiseAll(input), [undefined, 'ready', undefined, 42]);
});

test('promiseAll adopts thenables and preserves rejection reasons', async () => {
  assert.deepEqual(await promiseAll([{ then: (resolve) => resolve('done') }]), ['done']);
  const reason = new Error('offline');
  const pending = new Promise(() => {});
  await assert.rejects(promiseAll([pending, Promise.reject(reason)]), (error) => error === reason);
});

test('promiseAll does not cancel remaining work after rejection', async () => {
  let finish;
  const remaining = new Promise((resolve) => { finish = resolve; });
  await assert.rejects(promiseAll([Promise.reject(new Error('failed')), remaining]), /failed/);
  finish('finished');
  assert.equal(await remaining, 'finished');
  assert.equal(namedPromiseAll, promiseAll);
});
