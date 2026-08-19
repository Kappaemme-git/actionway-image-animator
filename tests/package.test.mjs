import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

const root = resolve(import.meta.dirname, '..');
const skill = readFileSync(resolve(root, 'animate-images-with-actionway/SKILL.md'), 'utf8');
const readme = readFileSync(resolve(root, 'README.md'), 'utf8');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));

test('ships the intended Codex skill and installer', () => {
  assert.match(skill, /^name: animate-images-with-actionway$/m);
  assert.match(skill, /explicit yes\/no confirmation/);
  assert.equal(pkg.bin['codex-actionway-image-animator'], 'bin/install.js');
  assert.ok(statSync(resolve(root, 'bin/install.js')).isFile());
});

test('README discloses sponsorship, direct URL requirement, and spending confirmation', () => {
  assert.match(readme, /sponsored by \[Actionway\]/i);
  assert.match(readme, /direct HTTPS/i);
  assert.match(readme, /explicit confirmation/i);
  assert.match(readme, /no charge was made/i);
});
