import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInstallerPackageContent,
  detectPlatform,
  getDownloadArtifact,
} from './downloads';
import { filterDocuments, validateEmail } from './workspace';
import { WORKBENCH_DOCUMENTS } from '../data/paperworkOsData';

test('detectPlatform identifies macOS, Windows, and Linux user agents', () => {
  assert.equal(
    detectPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5)'),
    'macos'
  );
  assert.equal(
    detectPlatform('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'),
    'windows'
  );
  assert.equal(
    detectPlatform('Mozilla/5.0 (X11; Linux x86_64)'),
    'linux'
  );
  assert.equal(detectPlatform('Unknown Agent'), 'macos');
});

test('getDownloadArtifact resolves .dmg, .exe, and .AppImage formats accurately', () => {
  const macArm = getDownloadArtifact('macos', 'arm64');
  assert.equal(macArm.extension, '.dmg');
  assert.match(macArm.filename, /\.dmg$/);

  const winX64 = getDownloadArtifact('windows', 'x64');
  assert.equal(winX64.extension, '.exe');
  assert.match(winX64.filename, /\.exe$/);

  const linuxAppImage = getDownloadArtifact('linux', 'x64');
  assert.equal(linuxAppImage.extension, '.AppImage');
  assert.match(linuxAppImage.filename, /\.AppImage$/);

  const manifest = buildInstallerPackageContent(linuxAppImage);
  assert.match(manifest, /SHA-256:/);
  assert.match(manifest, /\.AppImage/);
});

test('filterDocuments filters by category and search query across extracted fields', () => {
  const all = filterDocuments(WORKBENCH_DOCUMENTS, '', 'all');
  assert.equal(all.length, WORKBENCH_DOCUMENTS.length);

  const taxOnly = filterDocuments(WORKBENCH_DOCUMENTS, '', 'tax');
  assert.equal(taxOnly.length, 1);
  assert.equal(taxOnly[0].id, 'tax-2025');

  const queryMatch = filterDocuments(WORKBENCH_DOCUMENTS, 'Escrow #8841', 'all');
  assert.equal(queryMatch.length, 1);
  assert.equal(queryMatch[0].id, 'lease-2026');

  const noMatch = filterDocuments(WORKBENCH_DOCUMENTS, 'nonexistent-clause', 'all');
  assert.equal(noMatch.length, 0);
});

test('validateEmail rejects empty or malformed email strings and accepts valid ones', () => {
  assert.equal(validateEmail('').valid, false);
  assert.equal(validateEmail('   ').valid, false);
  assert.equal(validateEmail('invalid-email').valid, false);
  assert.equal(validateEmail('user@domain').valid, false);
  assert.equal(validateEmail('alex@household.org').valid, true);
});
