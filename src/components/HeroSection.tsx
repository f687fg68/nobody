import { ArrowDownToLine, Check, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  APP_VERSION,
  PLATFORM_GROUPS,
  type DownloadArtifact,
  type PlatformId,
} from '../utils/downloads';

interface HeroSectionProps {
  selectedPlatform: PlatformId;
  onSelectPlatform: (platform: PlatformId) => void;
  activeArtifact: DownloadArtifact;
  recentDownload: DownloadArtifact | null;
  onDownload: (artifact: DownloadArtifact) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection({
  selectedPlatform,
  onSelectPlatform,
  activeArtifact,
  recentDownload,
  onDownload,
}: HeroSectionProps) {
  return (
    <section id="top" className="relative bg-white pt-14 pb-12 lg:pt-20 lg:pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="text-sm font-medium text-[#9C7242] tracking-tight mb-4"
          >
            PaperworkOS · Desktop Release {APP_VERSION}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
            className="text-[clamp(2.35rem,4.5vw,3.85rem)] font-semibold tracking-tight leading-[1.08] text-[#111317] text-balance"
          >
            Your personal paperwork, quietly organized.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT }}
            className="mt-5 text-base sm:text-lg leading-relaxed text-[#4E535C] max-w-2xl"
          >
            PaperworkOS is an AI-powered personal paperwork operating system. Securely store,
            understand, retrieve, manage, and prepare your personal documents—reducing repetitive
            household administration across every season.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT }}
            className="mt-8 flex flex-col gap-4"
          >
            {/* Interactive OS Switcher + Primary Download Action */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div
                role="tablist"
                aria-label="Select desktop operating system"
                className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto items-center p-1 bg-[#F8F7F4] border border-[#E6E4DE] rounded-xl"
              >
                {PLATFORM_GROUPS.map((group) => {
                  const isActive = group.id === selectedPlatform;
                  return (
                    <button
                      key={group.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => onSelectPlatform(group.id)}
                      className={`relative px-2 sm:px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B466B] ${
                        isActive ? 'text-[#111317]' : 'text-[#4E535C] hover:text-[#111317]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-os-tab"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 bg-white border border-[#E6E4DE] rounded-lg shadow-xs"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1 sm:gap-1.5">
                        <span>{group.name}</span>
                        <span className="font-mono text-[11px] sm:text-xs text-[#747A84]">
                          {group.extension}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onDownload(activeArtifact)}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-medium text-white bg-[#2B466B] hover:bg-[#213756] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2B466B]"
              >
                <ArrowDownToLine className="w-4 h-4" />
                <span>
                  Download for {activeArtifact.platformLabel} ({activeArtifact.extension})
                </span>
              </button>
            </div>

            {/* Quiet unboxed metadata or download feedback */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#4E535C]">
              {recentDownload && recentDownload.id === activeArtifact.id ? (
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 font-medium text-[#2B466B]"
                >
                  <Check className="w-4 h-4 text-[#9C7242]" />
                  <span>Downloading {recentDownload.filename}</span>
                </span>
              ) : (
                <span className="font-mono tabular-nums text-[#111317]">
                  {activeArtifact.filename}
                </span>
              )}
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeArtifact.sizeMb}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArtifact.requirement}</span>
              <span aria-hidden="true">·</span>
              <a
                href="#downloads"
                className="inline-flex items-center gap-0.5 font-medium text-[#2B466B] hover:underline whitespace-nowrap"
              >
                <span>All architectures &amp; SHA-256</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
