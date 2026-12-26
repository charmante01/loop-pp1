import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const problemFiles = readdirSync(join(root, 'problems'))
  .filter((name) => name.endsWith('.js'))
  .sort()
  .map((name) => join('problems', name));

const files = [
  'app.js',
  'editor.js',
  'runner.js',
  join('netlify', 'functions', 'run.mjs'),
  ...problemFiles,
];

for (const relPath of files) {
  execFileSync(process.execPath, ['--check', join(root, relPath)], { stdio: 'inherit' });
}

console.log(`Syntax check passed for ${files.length} JavaScript files.`);
