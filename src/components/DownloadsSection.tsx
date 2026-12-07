import { useState } from 'react';
import { ArrowDownToLine, Check, ChevronDown, Copy, Laptop, Monitor, Terminal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  APP_VERSION,
  PLATFORM_GROUPS,
  type ArchId,
  type DownloadArtifact,
  type PlatformId,
} from '../utils/downloads';

interface DownloadsSectionProps {
  detectedPlatform: PlatformId;
  selectedArchByPlatform: Record<PlatformId, ArchId>;
  onSelectArch: (platform: PlatformId, arch: ArchId) => void;
  recentDownload: DownloadArtifact | null;
  onDownload: (artifact: DownloadArtifact) => void;
}

const PLATFORM_ICONS: Record<PlatformId, typeof Laptop> = {
  macos: Laptop,
  windows: Monitor,
  linux: Terminal,
};

export function DownloadsSection({
  detectedPlatform,
  selectedArchByPlatform,
  onSelectArch,
  recentDownload,
  onDownload,
}: DownloadsSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedStepsId, setExpandedStepsId] = useState<PlatformId | null>(null);

  const handleCopySha = async (artifact: DownloadArtifact) => {
    try {
      await navigator.clipboard.writeText(artifact.sha256);
    } catch {
      // Fallback if clipboard API is restricted
    }
    setCopiedId(artifact.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === artifact.id ? null : prev));
    }, 2400);
  };

  return (
    <section id="downloads" className="scroll-mt-20 py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9C7242] mb-2">Desktop Releases</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111317] text-balance">
              Download PaperworkOS for macOS, Windows, or Linux.
            </h2>
            <p className="mt-3 text-base text-[#4E535C] leading-relaxed">
              Every installer is self-contained, signed, and ships with offline document parsing.
              Choose your operating system and processor architecture below.
            </p>
          </div>
          <div className="text-sm text-[#4E535C] font-mono tabular-nums whitespace-nowrap">
            Release {APP_VERSION} · Signed builds
          </div>
        </div>

        {/* Active Download Receipt Banner */}
        <AnimatePresence>
          {recentDownload && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              role="status"
              className="mb-8 rounded-2xl border border-[#2B466B]/30 bg-[#F8F7F4] p-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#2B466B] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111317]">
                      Download started: <span className="font-mono">{recentDownload.filename}</span>
                    </p>
                    <p className="mt-1 text-xs text-[#4E535C] font-mono break-all">
                      SHA-256: {recentDownload.sha256}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopySha(recentDownload)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111317] bg-white border border-[#E6E4DE] rounded-lg hover:bg-[#F2F0EB] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedId === recentDownload.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2B466B]" />
                        <span>Checksum copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#4E535C]" />
                        <span>Copy SHA-256</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <ol className="mt-4 pt-4 border-t border-[#E6E4DE] grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-[#4E535C]">
                {recentDownload.installSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="font-mono font-semibold text-[#2B466B] shrink-0">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Three Platform Download Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {PLATFORM_GROUPS.map((group, index) => {
            const Icon = PLATFORM_ICONS[group.id];
            const selectedArch = selectedArchByPlatform[group.id] ?? group.defaultArch;
            const artifact =
              group.variants.find((v) => v.arch === selectedArch) ?? group.variants[0];
            const isDetected = detectedPlatform === group.id;
            const isStepsOpen = expandedStepsId === group.id;

            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-2xl border p-7 flex flex-col justify-between gap-6 transition-colors ${
                  isDetected
                    ? 'border-[#2B466B] bg-[#FCFBF9]'
                    : 'border-[#E6E4DE] bg-white'
                }`}
              >
                <div>
                  {/* Card Top Header */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="inline-flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#F8F7F4] border border-[#E6E4DE] flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#2B466B]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#111317]">{group.name}</h3>
                        <p className="font-mono text-xs text-[#747A84]">{group.extension}</p>
                      </div>
                    </div>

                    {isDetected && (
                      <span className="text-xs font-medium text-[#2B466B]">
                        Recommended
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#4E535C] leading-relaxed min-h-[2.75rem]">
                    {group.summary}
                  </p>

                  {/* Architecture Selector */}
                  <div className="mt-6">
                    <p className="text-xs font-medium text-[#4E535C] mb-2">Architecture</p>
                    <div className="grid grid-cols-2 gap-2">
                      {group.variants.map((variant) => {
                        const active = variant.arch === artifact.arch;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() => onSelectArch(group.id, variant.arch)}
                            className={`px-2.5 py-2 text-xs font-medium rounded-lg border text-center whitespace-nowrap truncate transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B466B] ${
                              active
                                ? 'bg-[#111317] text-white border-[#111317]'
                                : 'bg-[#F8F7F4] text-[#4E535C] border-[#E6E4DE] hover:text-[#111317]'
                            }`}
                          >
                            {variant.archLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Package Metadata */}
                  <dl className="mt-5 pt-5 border-t border-[#E6E4DE] space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#4E535C]">Package</dt>
                      <dd className="font-mono text-[#111317] truncate max-w-[210px]">
                        {artifact.filename}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#4E535C]">Size</dt>
                      <dd className="font-mono text-[#111317] tabular-nums">{artifact.sizeMb}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-2 min-h-[2.25rem]">
                      <dt className="text-[#4E535C] shrink-0">Requires</dt>
                      <dd className="text-[#111317] text-right">{artifact.requirement}</dd>
                    </div>
                  </dl>
                </div>

                {/* Action Stack */}
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onDownload(artifact)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#2B466B] hover:bg-[#213756] rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2B466B]"
                  >
                    <ArrowDownToLine className="w-4 h-4" />
                    <span>Download {artifact.extension}</span>
                  </button>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleCopySha(artifact)}
                      aria-label={`Copy SHA-256 checksum for ${artifact.filename}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4E535C] hover:text-[#111317] transition-colors cursor-pointer py-1"
                    >
                      {copiedId === artifact.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2B466B]" />
                          <span className="text-[#2B466B]">SHA-256 copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy SHA-256</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      aria-expanded={isStepsOpen}
                      onClick={() =>
                        setExpandedStepsId((prev) => (prev === group.id ? null : group.id))
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#4E535C] hover:text-[#111317] transition-colors cursor-pointer py-1"
                    >
                      <span>Install notes</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isStepsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {isStepsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="mt-1 rounded-xl bg-[#F8F7F4] border border-[#E6E4DE] p-3.5"
                      >
                        <ol className="space-y-1.5 text-xs text-[#4E535C]">
                          {artifact.installSteps.map((step, i) => (
                            <li key={step} className="flex items-start gap-2">
                              <span className="font-mono text-[#9C7242] shrink-0">
                                {i + 1}.
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
