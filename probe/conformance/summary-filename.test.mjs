import assert from 'node:assert/strict';
import test from 'node:test';
import { summaryFilename } from './summary-filename.mjs';

test('Goose release, source and unlabelled runs write different conformance artifacts', () => {
  const name = build => summaryFilename('goose', '1.62.0', '1.61.0', 'goose', build);
  assert.equal(name({ channel: 'release', commit: '12226d47' }), 'goose@1.62.0.json');
  assert.equal(name({ channel: 'source', commit: '12226d47' }), 'goose@1.62.0+source.12226d47.json');
  assert.equal(name({}), 'goose@1.62.0+unidentified.json');
  assert.throws(() => name({ channel: 'source' }));
});

test('compound and unusual versions resolve to the same basename through a URL', () => {
  for (const version of ['1.64.0+mcp-2.3.0', 'topic/branch', 'version%2B']) {
    const name = summaryFilename('strands', version, 'previous', 'strands', {});
    assert.equal(decodeURIComponent(new URL(name, 'https://example.com/').pathname), '/' + name);
    assert.equal(name.includes('/'), false);
  }
  assert.equal(summaryFilename('pi', '1.8.0', '1.8.0', 'pi', {}), 'pi.json');
});
