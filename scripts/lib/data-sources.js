/** Keep citations to the curated list on the revision the registry actually read. */
export function evidenceUrl(evidence) {
  if (evidence.url) return evidence.url;
  if (evidence.source === 'apify/mcp-client-capabilities' && evidence.commit) {
    return `https://github.com/apify/mcp-client-capabilities/blob/${evidence.commit}/src/mcp_client_capabilities/mcp-clients.json`;
  }
}

export function observedSourceLabel(source) {
  return source === 'evalstate/mcp-clients'
    ? '[evalstate’s MCP client dataset on Hugging Face](https://huggingface.co/datasets/evalstate/mcp-clients)'
    : `\`${source}\``;
}
