// Looks up every figure on the page in the repository it comes from and
// records a permanent link to the line. Exits with an error if one is missing.
// Run: npm run check:figures
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { claims } from '../src/data/claims.mjs';

const owner = 'morichtereur';
const heads = {}, files = {}, sources = {}, missing = [];

for (const [key, [repo, path, text]] of Object.entries(claims)) {
  heads[repo] ??= execFileSync('git', ['ls-remote', `https://github.com/${owner}/${repo}`, 'HEAD'])
    .toString().split(/\s/)[0];
  const id = `${repo}/${heads[repo]}/${path}`;
  files[id] ??= execFileSync('curl', ['-fsSL', `https://raw.githubusercontent.com/${owner}/${id}`], {
    maxBuffer: 2 ** 26,
  }).toString().split(/\r?\n/);
  const line = files[id].findIndex((l) => l.includes(text)) + 1;
  if (!line) missing.push(`${key}: "${text}" is not in ${repo}/${path}`);
  sources[key] = `https://github.com/${owner}/${repo}/blob/${heads[repo]}/${path}${path.endsWith('.md') ? '?plain=1' : ''}#L${line}`;
}

if (missing.length) {
  console.error(`Not found:\n  ${missing.join('\n  ')}`);
  process.exit(1);
}
const checked = new Date().toISOString().slice(0, 10);
writeFileSync(new URL('../src/data/sources.json', import.meta.url), JSON.stringify({ checked, sources }, null, 2) + '\n');
console.log(`${Object.keys(sources).length} figures found in their source files.`);
