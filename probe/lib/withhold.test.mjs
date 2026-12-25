import test from 'node:test';
import assert from 'node:assert/strict';
import { withholdBody, withholdText } from '../dist/lib/withhold.js';

const PROMPT = 'Call the tool probe_summary_and_data once.';

test('client text goes and paragraphs naming the server tools stay', () => {
  const out = withholdText('Secret instructions.\n\nMore of them.\n\nDeferred tools:\nmcp__probe__aux_lookup_001\n\nTail.', PROMPT);
  assert.equal(out, "<withheld: 33 characters of the client's own text>\n\nDeferred tools:\nmcp__probe__aux_lookup_001\n\n<withheld: 5 characters of the client's own text>");
  assert.equal(withholdText(PROMPT, PROMPT), PROMPT);
});

test('a request body keeps tool names, probe tools and tool results only', () => {
  const probeTool = { name: 'mcp__probe__aux_lookup_001', description: 'MARK_TDESC_001 x', input_schema: { type: 'object' } };
  const result = { type: 'tool_result', tool_use_id: 'a', content: 'the result' };
  const out = withholdBody(
    {
      model: 'm',
      metadata: { user_id: 'device' },
      system: [{ type: 'text', text: 'Secret system' }],
      messages: [
        { role: 'user', content: [{ type: 'text', text: 'Secret reminder' }, { type: 'text', text: PROMPT }, result] },
        { role: 'system', content: 'Secret note' },
      ],
      tools: [{ name: 'Bash', description: 'Secret description', input_schema: { secret: 1 } }, probeTool],
    },
    PROMPT
  );
  const text = JSON.stringify(out);
  assert.doesNotMatch(text, /secret/i);
  assert.doesNotMatch(text, /device/);
  assert.match(text, /"name":"Bash"/);
  assert.deepEqual(out.tools[1], probeTool);
  assert.equal(out.messages[0].content[1].text, PROMPT);
  assert.deepEqual(out.messages[0].content[2], result);
});
