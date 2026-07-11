import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'dist/index.vite.html');
const target = resolve(root, 'dist/index.html');

if (!existsSync(source)) {
  throw new Error(`Expected Vite HTML output at ${source}`);
}

const html = readFileSync(source, 'utf8').replace(/[ \t]+$/gm, '');
writeFileSync(target, html);
rmSync(source);
