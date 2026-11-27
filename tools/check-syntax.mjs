#!/usr/bin/env node
// `node --check` on every JavaScript file under the given directories, relative to the current
// directory (default: src tools test). Missing directories are skipped.
//   node engine/tools/check-syntax.mjs src tools test engine/src engine/tools
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(process.cwd());
const dirs = process.argv.slice(2).length ? process.argv.slice(2) : ['src', 'tools', 'test'];
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.(m?js)$/.test(f)) files.push(p); } };
for (const d of dirs) if (existsSync(join(root, d))) walk(join(root, d));
let bad = 0;
for (const f of files) {
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); }
  catch (e) { bad++; console.error(`✗ ${f}\n${e.stderr}`); }
}
console.log(`${files.length - bad}/${files.length} files OK`);
process.exit(bad ? 1 : 0);
