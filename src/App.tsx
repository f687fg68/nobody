import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PaperworkWorkbench } from './components/PaperworkWorkbench';
import { OutcomeStrip } from './components/OutcomeStrip';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { SecuritySection } from './components/SecuritySection';
import { DownloadsSection } from './components/DownloadsSection';
import { ReleaseNotifySection } from './components/ReleaseNotifySection';
import { Footer } from './components/Footer';
import {
  detectPlatform,
  getDownloadArtifact,
  triggerDesktopDownload,
  type ArchId,
  type DownloadArtifact,
  type PlatformId,
} from './utils/downloads';

export default function App() {
  const [detectedPlatform, setDetectedPlatform] = useState<PlatformId>('macos');
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('macos');
  const [selectedArchByPlatform, setSelectedArchByPlatform] = useState<Record<PlatformId, ArchId>>({
    macos: 'arm64',
    windows: 'x64',
    linux: 'x64',
  });
  const [recentDownload, setRecentDownload] = useState<DownloadArtifact | null>(null);

  useEffect(() => {
    const detected = detectPlatform(window.navigator.userAgent);
    setDetectedPlatform(detected);
    setSelectedPlatform(detected);
  }, []);

  const activeArtifact = getDownloadArtifact(
    selectedPlatform,
    selectedArchByPlatform[selectedPlatform]
  );

  const handleSelectArch = (platform: PlatformId, arch: ArchId) => {
    setSelectedArchByPlatform((prev) => ({
      ...prev,
      [platform]: arch,
    }));
  };

  const handleDownload = (artifact: DownloadArtifact) => {
    triggerDesktopDownload(artifact);
    setRecentDownload(artifact);
  };

  const handleHeaderDownloadClick = () => {
    const el = document.getElementById('downloads');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111317] flex flex-col">
        <Navbar onDownloadClick={handleHeaderDownloadClick} />
        <main className="flex-1">
          <HeroSection
            selectedPlatform={selectedPlatform}
            onSelectPlatform={setSelectedPlatform}
            activeArtifact={activeArtifact}
            recentDownload={recentDownload}
            onDownload={handleDownload}
          />
          <PaperworkWorkbench />
          <OutcomeStrip />
          <CapabilitiesSection />
          <SecuritySection />
          <DownloadsSection
            detectedPlatform={detectedPlatform}
            selectedArchByPlatform={selectedArchByPlatform}
            onSelectArch={handleSelectArch}
            recentDownload={recentDownload}
            onDownload={handleDownload}
          />
          <ReleaseNotifySection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
