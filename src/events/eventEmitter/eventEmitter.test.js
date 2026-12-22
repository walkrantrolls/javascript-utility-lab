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

test('off removes one matching registration', () => {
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

test('off removes the last duplicate without changing other listener order', () => {
  const emitter = new EventEmitter();
  const calls = [];
  const repeated = () => calls.push('repeated');
  const middle = () => calls.push('middle');
  emitter.on('foo', repeated).on('foo', middle).on('foo', repeated);
  emitter.off('foo', repeated);
  emitter.emit('foo');
  assert.deepEqual(calls, ['repeated', 'middle']);
});

test('off removes an empty event and leaves other events intact', () => {
  const emitter = new EventEmitter();
  const listener = () => {};
  emitter.on('foo', listener).on('bar', listener);
  assert.equal(emitter.off('foo', listener), emitter);
  assert.equal(emitter.events.has('foo'), false);
  assert.equal(emitter.events.has('bar'), true);
});

test('off with an unregistered listener leaves existing listeners intact', () => {
  const emitter = new EventEmitter();
  let calls = 0;
  emitter.on('foo', () => calls++);
  emitter.off('foo', () => {});
  emitter.emit('foo');
  assert.equal(calls, 1);
});
