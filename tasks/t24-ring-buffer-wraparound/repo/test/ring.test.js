import test from 'node:test';
import assert from 'node:assert/strict';
import { RingBuffer } from '../src/ring.js';

test('stores items under capacity', () => {
  const rb = new RingBuffer(4);
  rb.push('a');
  rb.push('b');
  assert.deepEqual(rb.toArray(), ['a', 'b']);
});
