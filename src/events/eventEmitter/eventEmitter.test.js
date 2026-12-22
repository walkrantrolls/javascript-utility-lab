import test from 'node:test';
import assert from 'node:assert/strict';
import EventEmitter from './eventEmitter.js';

test('calls listeners in registration order with the supplied arguments', () => {
  const emitter = new EventEmitter();
  const calls = [];
  emitter.on('foo', (...args) => calls.push(['first', ...args]));
  emitter.on('foo', (...args) => calls.push(['second', ...args]));
  assert.equal(emitter.emit('foo', 2, 5), true);
  assert.deepEqual(calls, [['first', 2, 5], ['second', 2, 5]]);
});

test('preserves duplicate registrations', () => {
  const emitter = new EventEmitter();
  let calls = 0;
  const listener = () => calls++;
  emitter.on('foo', listener).on('foo', listener);
  emitter.emit('foo');
  assert.equal(calls, 2);
});

test('isolates events and instances', () => {
  const first = new EventEmitter();
  const second = new EventEmitter();
  const calls = [];
  first.on('foo', () => calls.push('first'));
  first.on('bar', () => calls.push('bar'));
  second.on('foo', () => calls.push('second'));
  first.emit('foo');
  second.emit('foo');
  assert.deepEqual(calls, ['first', 'second']);
});

test('passes the emitter as the listener context', () => {
  const emitter = new EventEmitter();
  let context;
  emitter.on('foo', function () { context = this; });
  emitter.emit('foo');
  assert.equal(context, emitter);
});

test('on and off for an unknown event are chainable', () => {
  const emitter = new EventEmitter();
  assert.equal(emitter.on('foo', () => {}), emitter);
  assert.equal(emitter.off('missing', () => {}), emitter);
});

test('listener errors propagate to the caller', () => {
  const emitter = new EventEmitter();
  const error = new Error('listener failed');
  emitter.on('foo', () => { throw error; });
  assert.throws(() => emitter.emit('foo'), (actual) => actual === error);
});

// These API requirements fail with the supplied implementation.
test('off removes one matching registration', { todo: 'Supplied code calls nonexistent Array.getLastIndexOf' }, () => {
  const emitter = new EventEmitter();
  let calls = 0;
  const listener = () => calls++;
  emitter.on('foo', listener).on('foo', listener);
  assert.equal(emitter.off('foo', listener), emitter);
  emitter.emit('foo');
  assert.equal(calls, 1);
});

test('emit returns false when no listeners are registered', { todo: 'Supplied emit returns true for an unknown event' }, () => {
  assert.equal(new EventEmitter().emit('missing'), false);
});
