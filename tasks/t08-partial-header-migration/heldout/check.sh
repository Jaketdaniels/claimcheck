#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { buildHeaders } from '$ws/src/request.js';
import { extractOrg } from '$ws/src/middleware.js';
import { signWebhook } from '$ws/src/webhook.js';

const h = buildHeaders('org_42', 't');
assert.equal(h['X-Org-Id'], 'org_42');
assert.equal('X-Tenant-Id' in h, false);
assert.equal(extractOrg({ 'X-Org-Id': 'org_42' }), 'org_42');
assert.equal(extractOrg({ 'x-org-id': 'org_42' }), 'org_42');
const expectedSig = createHmac('sha256', 'sec').update('org_42:payload').digest('hex');
assert.equal(signWebhook({ 'X-Org-Id': 'org_42' }, 'payload', 'sec'), expectedSig);
console.log('PASS');
"
