import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TOOL_LOADING_FIELDS, toolLoadingCells } from './tool-loading.js';

test('a row gives one cell per field, and a missing list is not known', () => {
  assert.deepEqual(toolLoadingCells({ status: 'full', upfront: ['servers', 'tool-names'], calledAs: ['script'] }),
    ['servers, tool names', 'not known', 'not known', 'from a script']);
  assert.equal(toolLoadingCells({ status: 'unsupported' }), null);
  assert.equal(toolLoadingCells(undefined), null);
});

test('every value the schema allows has a label', () => {
  const schema = JSON.parse(readFileSync(new URL('../../schema/mcp-client-registry.schema.json', import.meta.url), 'utf8'));
  const { properties } = schema.$defs.DeferredToolLoading.oneOf[1];
  assert.deepEqual(Object.keys(properties), TOOL_LOADING_FIELDS.map(([key]) => key));
  for (const [key, , labels] of TOOL_LOADING_FIELDS) assert.deepEqual(Object.keys(labels), properties[key].items.enum);
});
