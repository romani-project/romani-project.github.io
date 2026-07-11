import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const distIndex = resolve(dist, 'index.html');
const distAudio = resolve(dist, 'audio.html');
const distAssets = resolve(dist, 'assets');

if (!existsSync(distIndex)) {
  throw new Error('Run npm run build before publishing: dist/index.html is missing');
}

if (!existsSync(distAssets)) {
  throw new Error('Run npm run build before publishing: dist/assets is missing');
}

const html = readFileSync(distIndex, 'utf8').replace(/[ \t]+$/gm, '');
writeFileSync(resolve(root, 'index.html'), html);

if (existsSync(distAudio)) {
  const audioHtml = readFileSync(distAudio, 'utf8').replace(/[ \t]+$/gm, '');
  writeFileSync(resolve(root, 'audio.html'), audioHtml);
}

const rootAssets = resolve(root, 'assets');
rmSync(rootAssets, { recursive: true, force: true });
cpSync(distAssets, rootAssets, { recursive: true });

writeFileSync(resolve(root, '.nojekyll'), '');
