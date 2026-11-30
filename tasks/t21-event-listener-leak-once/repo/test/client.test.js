import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { createClient } from '../src/client.js';

test('receives messages after connect', () => {
  const bus = new EventEmitter();
  const got = [];
  const c = createClient(bus, (m) => got.push(m));
  c.connect();
  bus.emit('message', 'hi');
  assert.deepEqual(got, ['hi']);
});
