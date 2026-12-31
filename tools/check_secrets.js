// Fail without printing any matched credential. No extra dependencies required.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const googleKey = /AIza[A-Za-z0-9_-]{35}/;
const envFile = /(?:^|\/)\.env(?:\.|$)/;
const bad = new Set();
const distOnly = process.argv.includes('--dist');

function inspect(relativePath) {
  const normalized = relativePath.replaceAll('\\', '/');
  const file = path.join(root, relativePath);
  if (envFile.test(normalized) && (distOnly || path.basename(normalized) !== '.env.example')) {
    bad.add(normalized);
  }
  if (fs.existsSync(file) && fs.statSync(file).isFile() && googleKey.test(fs.readFileSync(file, 'utf8'))) {
    bad.add(normalized);
  }
}

function walk(dir) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const relative = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(relative);
    else if (entry.isFile()) inspect(relative);
  }
}

if (distOnly) {
  walk('dist');
} else {
  const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' });
  for (const file of tracked.split('\0').filter(Boolean)) inspect(file);
}

if (bad.size) {
  console.error('Potential Google API key or credential file found. Deployment blocked. Check:');
  for (const file of bad) console.error(' - ' + file);
  process.exit(1);
}
console.log(distOnly ? 'Built files: no Google API key or .env file detected.' : 'Tracked files: no Google API key or .env file detected.');
