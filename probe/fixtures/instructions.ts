// Server instructions for the instructions scenarios. The text is a ladder: lines of exactly
// 100 characters, newline included, each starting with a marker that carries its own offset, and
// a last marker at the end. The highest marker in a model request says where the client cut it.
// The copies in the initialize and server/discover results use different markers, so a capture
// shows which one the client used.
export type InstructionsVariant = 'short' | 'long';
export type InstructionsSource = 'initialize' | 'server/discover';

export const STEP = 100;
const LINES: Record<InstructionsVariant, number> = { short: 2, long: 100 };
const TAG: Record<InstructionsSource, string> = { initialize: 'INIT', 'server/discover': 'DISC' };
const FILLER = 'Call the probe tool before you answer a question about open issues in this project tracker.';

export const instructionMarker = (source: InstructionsSource, at: number | 'END'): string =>
  `MARK_INSTR_${TAG[source]}_${at === 'END' ? at : String(at).padStart(5, '0')}`;

/** Matches any instruction marker: group 1 is the source tag, group 2 the offset or END. */
export const MARKER_PATTERN = /MARK_INSTR_(INIT|DISC)_(\d{5}|END)/g;

export const sourceOfTag = (tag: string): InstructionsSource => (tag === 'INIT' ? 'initialize' : 'server/discover');

export function serverInstructions(variant: InstructionsVariant, source: InstructionsSource): string {
  const lines: string[] = [];
  for (let i = 0; i < LINES[variant]; i++) lines.push(`${instructionMarker(source, i * STEP)} ${FILLER}`.padEnd(STEP - 1, '.').slice(0, STEP - 1));
  return `${lines.join('\n')}\n${instructionMarker(source, 'END')}`;
}
