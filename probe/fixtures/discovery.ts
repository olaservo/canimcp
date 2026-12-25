// Extra tools for the discovery scenarios. The server lists them beside the fixture tool, and
// each one has a marker in its name, its description and its input schema, so a capture shows
// which of the three the model was given, for how many tools, and where. Nothing calls them.
export type DiscoveryVariant = 'small' | 'large';

/** small stays under 8 KB of definitions with the fixture tool included, large is about 47 KB. */
export const EXTRA_TOOLS: Record<DiscoveryVariant, number> = { small: 8, large: 100 };

export type ToolPart = 'name' | 'description' | 'schema';

/** One pattern per part of a tool definition. Group 1 is the tool's number. */
export const PART_PATTERN: Record<ToolPart, RegExp> = {
  name: /aux_lookup_(\d{3})/g,
  description: /MARK_TDESC_(\d{3})/g,
  schema: /mark_tschema_(\d{3})/g,
};

export function extraTools(variant: DiscoveryVariant): Array<Record<string, unknown>> {
  return Array.from({ length: EXTRA_TOOLS[variant] }, (_, i) => {
    const n = String(i).padStart(3, '0');
    return {
      name: `aux_lookup_${n}`,
      description: `MARK_TDESC_${n} Looks up one entry in reference table ${n} by its key and returns the matching row, or an empty row when the key is not there.`,
      inputSchema: {
        type: 'object',
        properties: {
          [`mark_tschema_${n}`]: { type: 'string', description: `Key of the entry to look up in table ${n}.` },
          limit: { type: 'integer', minimum: 1, maximum: 50, description: 'Maximum number of rows to return.' },
        },
        required: [`mark_tschema_${n}`],
        additionalProperties: false,
      },
    };
  });
}
