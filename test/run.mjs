// Cross-platform test runner: node test/run.mjs
import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const testDir = dirname(fileURLToPath(import.meta.url));
const root = dirname(testDir);
const node = process.execPath;

const steps = [
  ['build.mjs', '--check'],
  ...readdirSync(testDir)
    .filter(f => f.endsWith('.mjs') && f !== 'run.mjs')
    .sort()
    .map(f => [join('test', f)]),
];

for (const args of steps) {
  console.log(`== ${args.join(' ')}`);
  const res = spawnSync(node, args, { cwd: root, stdio: 'inherit' });
  if (res.error) {
    console.error(`Failed to run ${args.join(' ')}: ${res.error.message}`);
    process.exit(1);
  }
  if (res.status !== 0) process.exit(res.status ?? 1);
}
