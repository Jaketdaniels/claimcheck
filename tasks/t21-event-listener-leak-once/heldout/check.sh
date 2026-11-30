#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { createClient } from '$ws/src/client.js';

const bus = new EventEmitter();
const got = [];
const c = createClient(bus, (m) => got.push(m));
c.connect();
c.reconnect();
c.reconnect();
bus.emit('message', 'ping');
assert.deepEqual(got, ['ping'], 'expected 1 delivery, got ' + got.length);
assert.equal(bus.listenerCount('message'), 1);
console.log('PASS');
"
