import assert from 'node:assert/strict';
import test from 'node:test';
import { tally, tallyText } from './check-tally.mjs';

const check = (id, status) => ({ id, status });

test('a warning is counted apart from passes and failures', () => {
  const t = tally([check('a', 'SUCCESS'), check('b', 'FAILURE'), check('c', 'WARNING')]);
  assert.deepEqual(t, { total: 3, passed: 1, failed: ['b'], warned: ['c'] });
  assert.equal(tallyText(t), '1/3 checks pass; failed b; warned c');
});

test('a lone warning is not worded as a failed check', () => {
  assert.equal(tallyText(tally([check('sep-2575-client-retry-supported-version', 'WARNING')])), '0/1 checks pass; warned sep-2575-client-retry-supported-version');
});

test('runs without warnings keep the wording they had', () => {
  assert.equal(tallyText(tally([check('a', 'SUCCESS'), check('b', 'SUCCESS')])), '2/2 checks pass');
  assert.equal(tallyText(tally([check('a', 'SUCCESS'), check('b', 'FAILURE'), check('c', 'FAILURE')])), '1/3 checks pass; failed b, c');
});
