export function Footer() {
  return (
    <footer className="bg-white border-t border-[#E6E4DE] py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <a href="#top" aria-label=".nobody PaperworkOS top" className="inline-block h-8 overflow-hidden">
            <img
              src="/assets/aistudio/Screenshot_2026-12-07_at_21.45.24_9708937b.png"
              alt=".nobody"
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-cover object-top mix-blend-multiply"
            />
          </a>
          <span className="text-xs text-[#747A84]">
            PaperworkOS · Local-first personal document operating system
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#4E535C]">
          <a href="#workbench" className="hover:text-[#111317] transition-colors">
            Workbench
          </a>
          <a href="#capabilities" className="hover:text-[#111317] transition-colors">
            Capabilities
          </a>
          <a href="#security" className="hover:text-[#111317] transition-colors">
            Security
          </a>
          <a href="#downloads" className="hover:text-[#111317] transition-colors font-mono">
            .dmg · .exe · .AppImage
          </a>
          <span className="text-[#747A84]">© 2026 nobody Labs</span>
        </div>
      </div>
    </footer>
  );
}
