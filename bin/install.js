#!/usr/bin/env node

import { spawnSync } from 'node:child_process';

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log(`
Actionway Image Animator

Install the animate-images-with-actionway skill for Codex.

Usage:
  npx --yes codex-actionway-image-animator@latest
`);
  process.exit(0);
}

console.log('Installing Actionway Image Animator for Codex...\n');
const result = spawnSync('npx', [
  '--yes',
  'skills',
  'add',
  'Kappaemme-git/actionway-image-animator',
  '-g',
  '-y',
  '--skill',
  'animate-images-with-actionway',
  '--agent',
  'codex'
], { stdio: 'inherit' });

if (result.error) {
  console.error('Installation failed:', result.error.message);
  process.exit(1);
}
process.exit(result.status ?? 1);
