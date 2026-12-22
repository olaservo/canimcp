import { test } from 'node:test';
import assert from 'node:assert/strict';
import { restoreCallId } from '../dist/lib/call-ids.js';

test('an id the client left alone is kept', () => {
  assert.equal(restoreCallId('call_probe_1', ['call_probe_1']), 'call_probe_1');
});
test('an id stripped to letters and digits is restored', () => {
  assert.equal(restoreCallId('callconf01', ['call_conf_0_1', 'call_conf_0_2']), 'call_conf_0_1');
});
test('an id two issued ids could stand for is left as sent', () => {
  assert.equal(restoreCallId('callconf011', ['call_conf_0_11', 'call_conf_01_1']), 'callconf011');
});
test('an unknown id and a missing id are left as sent', () => {
  assert.equal(restoreCallId('toolu_9', ['call_probe_1']), 'toolu_9');
  assert.equal(restoreCallId(undefined, ['call_probe_1']), undefined);
});
