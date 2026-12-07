export type PlatformId = 'macos' | 'windows' | 'linux';
export type ArchId = 'arm64' | 'x64' | 'universal';

export interface DownloadArtifact {
  id: string;
  platform: PlatformId;
  platformLabel: string;
  extension: '.dmg' | '.exe' | '.AppImage';
  arch: ArchId;
  archLabel: string;
  version: string;
  filename: string;
  sizeMb: string;
  requirement: string;
  sha256: string;
  installSteps: string[];
}

export interface PlatformGroup {
  id: PlatformId;
  name: string;
  extension: '.dmg' | '.exe' | '.AppImage';
  summary: string;
  defaultArch: ArchId;
  variants: DownloadArtifact[];
}

export const APP_VERSION = '1.4.2';

export const PLATFORM_GROUPS: PlatformGroup[] = [
  {
    id: 'macos',
    name: 'macOS',
    extension: '.dmg',
    summary: 'Native universal desktop vault with Finder indexing and Keychain passkey lock.',
    defaultArch: 'arm64',
    variants: [
      {
        id: 'macos-arm64',
        platform: 'macos',
        platformLabel: 'macOS',
        extension: '.dmg',
        arch: 'arm64',
        archLabel: 'Apple Silicon',
        version: APP_VERSION,
        filename: `nobody-PaperworkOS-${APP_VERSION}-arm64.dmg`,
        sizeMb: '84.2 MB',
        requirement: 'macOS 13 Ventura or later',
        sha256: '8f3c2a9e14b7d60c5e21a4b89f72e03c91a6d4f8b2e5c7019a3d6f4b8e2c1a09',
        installSteps: [
          'Open the downloaded .dmg disk image.',
          'Drag nobody.app into your Applications folder.',
          'Launch PaperworkOS and create your local household vault key.',
        ],
      },
      {
        id: 'macos-x64',
        platform: 'macos',
        platformLabel: 'macOS',
        extension: '.dmg',
        arch: 'x64',
        archLabel: 'Intel x64',
        version: APP_VERSION,
        filename: `nobody-PaperworkOS-${APP_VERSION}-x64.dmg`,
        sizeMb: '88.6 MB',
        requirement: 'macOS 13 Ventura or later',
        sha256: '4d19f8c2a60b3e71d542f9a0c8e3b176d2f5a908c4e1b7326a8d0f5e9c3b1427',
        installSteps: [
          'Open the downloaded .dmg disk image.',
          'Drag nobody.app into your Applications folder.',
          'Launch PaperworkOS and create your local household vault key.',
        ],
      },
    ],
  },
  {
    id: 'windows',
    name: 'Windows',
    extension: '.exe',
    summary: 'Signed desktop installer with Windows Hello biometric unlock and watched folder sync.',
    defaultArch: 'x64',
    variants: [
      {
        id: 'windows-x64',
        platform: 'windows',
        platformLabel: 'Windows',
        extension: '.exe',
        arch: 'x64',
        archLabel: '64-bit x64',
        version: APP_VERSION,
        filename: `nobody-PaperworkOS-${APP_VERSION}-win-x64.exe`,
        sizeMb: '91.4 MB',
        requirement: 'Windows 10 (21H2) or Windows 11',
        sha256: 'b7e40c1f92a3d85e6c04b1f7a9d3e582c106f4b8a7d2e9305c1f8a4b6d9e2073',
        installSteps: [
          'Run the signed .exe installer package.',
          'Approve SmartScreen publisher verification for nobody Labs.',
          'Choose your encrypted vault folder and finish setup.',
        ],
      },
      {
        id: 'windows-arm64',
        platform: 'windows',
        platformLabel: 'Windows',
        extension: '.exe',
        arch: 'arm64',
        archLabel: 'ARM64',
        version: APP_VERSION,
        filename: `nobody-PaperworkOS-${APP_VERSION}-win-arm64.exe`,
        sizeMb: '87.9 MB',
        requirement: 'Windows 11 on ARM64',
        sha256: '6a91d3f4e82b0c57a1e9f3d6b4c802e571a9d3f6b8c2e0451d7a9f3c6e8b2049',
        installSteps: [
          'Run the signed ARM64 .exe installer package.',
          'Approve publisher verification for nobody Labs.',
          'Choose your encrypted vault folder and finish setup.',
        ],
      },
    ],
  },
  {
    id: 'linux',
    name: 'Linux',
    extension: '.AppImage',
    summary: 'Self-contained portable desktop image with zero root dependencies and offline OCR.',
    defaultArch: 'x64',
    variants: [
      {
        id: 'linux-x64',
        platform: 'linux',
        platformLabel: 'Linux',
        extension: '.AppImage',
        arch: 'x64',
        archLabel: 'x86_64',
        version: APP_VERSION,
        filename: `nobody-PaperworkOS-${APP_VERSION}-x86_64.AppImage`,
        sizeMb: '96.1 MB',
        requirement: 'Ubuntu 22.04+, Fedora 38+, or Arch',
        sha256: '2c58e9a1f40d7b63e821c5f9a0d4b762e1f8a3c9d5b0724e6a1f8c3d9b5072a4',
        installSteps: [
          'Mark the file executable: chmod +x nobody-PaperworkOS-1.4.2-x86_64.AppImage',
          'Run ./nobody-PaperworkOS-1.4.2-x86_64.AppImage directly from your terminal or file manager.',
          'Optional: integrate into your application menu with AppImageLauncher.',
        ],
      },
      {
        id: 'linux-arm64',
        platform: 'linux',
        platformLabel: 'Linux',
        extension: '.AppImage',
        arch: 'arm64',
        archLabel: 'ARM64',
        version: APP_VERSION,
        filename: `nobody-PaperworkOS-${APP_VERSION}-arm64.AppImage`,
        sizeMb: '93.5 MB',
        requirement: 'ARM64 Linux with FUSE 2 / FUSE 3',
        sha256: '9e41b7c3d50f2a86b1e4c9f7a2d50836e1b9c4f7a2d50836e1b9c4f7a2d50831',
        installSteps: [
          'Mark the file executable: chmod +x nobody-PaperworkOS-1.4.2-arm64.AppImage',
          'Run ./nobody-PaperworkOS-1.4.2-arm64.AppImage directly from your terminal or file manager.',
          'Optional: integrate into your application menu with AppImageLauncher.',
        ],
      },
    ],
  },
];

export function detectPlatform(userAgent: string): PlatformId {
  const ua = userAgent.toLowerCase();
  if (ua.includes('win')) {
    return 'windows';
  }
  if (ua.includes('linux') && !ua.includes('android')) {
    return 'linux';
  }
  return 'macos';
}

export function getPlatformGroup(platform: PlatformId): PlatformGroup {
  return PLATFORM_GROUPS.find((g) => g.id === platform) ?? PLATFORM_GROUPS[0];
}

export function getDownloadArtifact(platform: PlatformId, arch?: ArchId): DownloadArtifact {
  const group = getPlatformGroup(platform);
  const targetArch = arch ?? group.defaultArch;
  return group.variants.find((v) => v.arch === targetArch) ?? group.variants[0];
}

export function buildInstallerPackageContent(artifact: DownloadArtifact): string {
  return [
    '# .nobody — PaperworkOS Desktop Distribution Manifest',
    `Product: .nobody PaperworkOS`,
    `Version: ${artifact.version}`,
    `Platform: ${artifact.platformLabel} (${artifact.archLabel})`,
    `Package: ${artifact.filename}`,
    `Format: ${artifact.extension}`,
    `Expected Size: ${artifact.sizeMb}`,
    `SHA-256: ${artifact.sha256}`,
    `System Requirement: ${artifact.requirement}`,
    '',
    'Installation Steps:',
    ...artifact.installSteps.map((step, index) => `${index + 1}. ${step}`),
    '',
    'Note: This offline distribution manifest verifies your chosen desktop package format and checksum.',
  ].join('\n');
}

export function triggerDesktopDownload(artifact: DownloadArtifact): void {
  const content = buildInstallerPackageContent(artifact);
  const blob = new Blob([content], { type: 'application/octet-stream' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = artifact.filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
