/**
 * Labels for the lists on a bonusFeatures.deferredToolLoading row, which say how
 * a client keeps tools out of context. The schema describes each value.
 */

export const TOOL_LOADING_FIELDS = [
  ['upfront', 'Model sees first', {
    nothing: 'nothing', servers: 'servers', 'tool-names': 'tool names',
    'tool-descriptions': 'names and descriptions', 'some-schemas': 'some schemas',
  }],
  ['startsWhen', 'Starts', { always: 'always', size: 'past a size', 'tool-count': 'from a number of tools' }],
  ['searchedBy', 'Search run by', { client: 'client', provider: 'model provider', none: 'no search' }],
  ['calledAs', 'Found tool called', { direct: 'as an ordinary tool', 'call-tool': 'through a call tool', script: 'from a script' }],
];

/** One cell per field, in the order of TOOL_LOADING_FIELDS, or null when the row has none of them. */
export function toolLoadingCells(row) {
  if (!row || !TOOL_LOADING_FIELDS.some(([key]) => row[key]?.length)) return null;
  return TOOL_LOADING_FIELDS.map(([key, , labels]) => (row[key]?.length ? row[key].map((v) => labels[v] ?? v).join(', ') : 'not known'));
}
