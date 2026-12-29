// Makes `children` optional in the Layout props schema of nextra-theme-docs 4.6.1: its Layout validates the
// props without `children`, which zod 4.4+ rejects. Upstream fixed it in 4.6.4, which is not on npm.
// shortcut: patches node_modules on install, delete this script and the postinstall once npm has nextra-theme-docs >= 4.6.4.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgDir = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'node_modules', 'nextra-theme-docs');
const { version } = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));

if (version !== '4.6.1') {
  console.warn(`[patchNextraZod] nextra-theme-docs ${version} is not 4.6.1: nothing patched, remove this script.`);
} else {
  const file = join(pkgDir, 'dist', 'schemas.js');
  const source = readFileSync(file, 'utf8');
  const patched = source.replace('\n  children: reactNode,\n', '\n  children: reactNode.optional(),\n');
  if (patched !== source) writeFileSync(file, patched);
  else if (!source.includes('\n  children: reactNode.optional(),\n')) {
    throw new Error('[patchNextraZod] children schema not found in nextra-theme-docs/dist/schemas.js');
  }
}
