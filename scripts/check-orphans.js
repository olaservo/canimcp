#!/usr/bin/env node
/**
 * Fails when a page in site/ is more than two clicks from the home page.
 *
 * A hub is the home page or a page the header or footer of every other page
 * links to. Every page in sitemap.xml must be a hub or be linked from one.
 * A page that fails needs a link from the index page of its section.
 *
 * Usage: node scripts/check-orphans.js   (after npm run build:site)
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const html = (url) => readFileSync(join(site, url.endsWith('/') ? `${url}index.html` : `${url}.html`), 'utf8');
const links = (text) => new Set([...text.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]));

const pages = [...readFileSync(join(site, 'sitemap.xml'), 'utf8').matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]);
// The header and footer are the same on every generated page, so one page's copy stands for all.
const chrome = html('/about').match(/<nav[\s\S]*?<\/nav>|<footer>[\s\S]*?<\/footer>/g).join('');
const hubs = new Set(['/', ...[...links(html('/')), ...links(chrome)].filter((url) => pages.includes(url))]);
const linked = new Set(hubs);
for (const hub of hubs) for (const url of links(html(hub).replace(/<nav[\s\S]*?<\/nav>|<footer>[\s\S]*?<\/footer>/g, ''))) linked.add(url);

const orphans = pages.filter((url) => !linked.has(url)).sort();
if (orphans.length) {
  console.error(orphans.join('\n'));
  console.error(`\ncheck-orphans: ${orphans.length} of ${pages.length} pages are not linked from the home page or from a page the header or footer links to`);
  process.exit(1);
}
console.log(`check-orphans: ${pages.length} pages, each linked from one of ${hubs.size} hubs`);
