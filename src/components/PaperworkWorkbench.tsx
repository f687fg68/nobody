import { useState } from 'react';
import {
  Check,
  FileCheck2,
  FolderLock,
  Search,
  Sparkles,
  CalendarClock,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CAPABILITIES, WORKBENCH_DOCUMENTS } from '../data/paperworkOsData';
import {
  filterDocuments,
  type CapabilityId,
  type DocumentCategory,
  type PaperworkDocument,
} from '../utils/workspace';

const CAPABILITY_ICONS: Record<CapabilityId, typeof FolderLock> = {
  store: FolderLock,
  understand: Sparkles,
  retrieve: Search,
  manage: CalendarClock,
  prepare: FileCheck2,
};

const CATEGORY_OPTIONS: Array<{ id: DocumentCategory; label: string }> = [
  { id: 'all', label: 'All records' },
  { id: 'housing', label: 'Housing' },
  { id: 'tax', label: 'Tax & Finance' },
  { id: 'identity', label: 'Identity' },
  { id: 'health', label: 'Health' },
];

export function PaperworkWorkbench() {
  const [activeCapability, setActiveCapability] = useState<CapabilityId>('understand');
  const [selectedDocId, setSelectedDocId] = useState<string>(WORKBENCH_DOCUMENTS[0].id);
  const [categoryFilter, setCategoryFilter] = useState<DocumentCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [packetCompiled, setPacketCompiled] = useState<Record<string, boolean>>({});
  const [scanPulseKey, setScanPulseKey] = useState<number>(0);

  const filteredDocs = filterDocuments(WORKBENCH_DOCUMENTS, searchQuery, categoryFilter);
  const selectedDoc: PaperworkDocument | undefined =
    filteredDocs.find((d) => d.id === selectedDocId) ?? filteredDocs[0];

  const activeCapInfo =
    CAPABILITIES.find((c) => c.id === activeCapability) ?? CAPABILITIES[0];

  const handleSelectDoc = (docId: string) => {
    setSelectedDocId(docId);
    setScanPulseKey((prev) => prev + 1);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setSelectedDocId(WORKBENCH_DOCUMENTS[0].id);
  };

  const handleAssemblePacket = (docId: string) => {
    setPacketCompiled((prev) => ({ ...prev, [docId]: true }));
  };

  return (
    <section id="workbench" className="scroll-mt-20 pb-20 lg:pb-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[#E6E4DE] bg-[#F8F7F4] p-2 sm:p-3 shadow-[0_24px_60px_-18px_rgba(17,19,23,0.08)]"
        >
          <div className="rounded-xl border border-[#E6E4DE] bg-white overflow-hidden">
            {/* Desktop Window Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 px-4 sm:px-5 py-3.5 border-b border-[#E6E4DE] bg-[#FCFBF9]">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-7 h-7 rounded-full bg-[#F8F7F4] border border-[#E6E4DE] flex items-center justify-center shrink-0">
                  <Layers className="w-3.5 h-3.5 text-[#2B466B]" />
                </div>
                <div className="flex items-center gap-2 text-sm min-w-0">
                  <span className="font-semibold text-[#111317] whitespace-nowrap">
                    Household Vault
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline text-[#747A84]">
                    ·
                  </span>
                  <span className="hidden sm:inline text-[#4E535C] truncate">
                    Interactive PaperworkOS preview
                  </span>
                </div>
              </div>

              {/* 5 Capability Mode Tabs */}
              <div
                role="tablist"
                aria-label="PaperworkOS workbench mode"
                className="flex flex-wrap sm:flex-nowrap items-center gap-1"
              >
                {CAPABILITIES.map((cap) => {
                  const Icon = CAPABILITY_ICONS[cap.id];
                  const isActive = cap.id === activeCapability;
                  return (
                    <button
                      key={cap.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveCapability(cap.id);
                        setScanPulseKey((prev) => prev + 1);
                      }}
                      className={`relative inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B466B] ${
                        isActive ? 'text-white' : 'text-[#4E535C] hover:text-[#111317] hover:bg-[#F8F7F4]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="workbench-cap-pill"
                          transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                          className="absolute inset-0 bg-[#2B466B] rounded-lg"
                        />
                      )}
                      <Icon className="relative z-10 w-3.5 h-3.5" />
                      <span className="relative z-10">{cap.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Workbench Main Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
              {/* Left Sidebar: Search, Filter & Document List */}
              <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#E6E4DE] p-5 bg-white flex flex-col gap-4">
                <div>
                  <label htmlFor="vault-search" className="sr-only">
                    Search household documents
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#747A84] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="vault-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search lease, EIN, FSA, passport..."
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#747A84] bg-[#F8F7F4] border border-[#E6E4DE] rounded-xl focus:outline-none focus:bg-white focus:border-[#2B466B] transition-colors"
                    />
                  </div>

                  {/* Category Filters */}
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    {CATEGORY_OPTIONS.map((cat) => {
                      const active = categoryFilter === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setCategoryFilter(cat.id)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B466B] ${
                            active
                              ? 'bg-[#111317] text-white'
                              : 'bg-[#F8F7F4] text-[#4E535C] hover:text-[#111317] hover:bg-[#F2F0EB]'
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Document Records List */}
                <div className="flex-1 flex flex-col gap-2" data-testid="workbench-doc-list">
                  {filteredDocs.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 rounded-xl border border-dashed border-[#E6E4DE] bg-[#F8F7F4]/60">
                      <p className="text-sm font-medium text-[#111317]">
                        No documents match &ldquo;{searchQuery}&rdquo;
                      </p>
                      <p className="mt-1 text-xs text-[#4E535C]">
                        Try searching for rent, W-2, passport, or FSA.
                      </p>
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#2B466B] bg-white border border-[#E6E4DE] rounded-lg hover:bg-[#F8F7F4] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset vault filter</span>
                      </button>
                    </div>
                  ) : (
                    <AnimatePresence mode="popLayout">
                      {filteredDocs.map((doc) => {
                        const isSelected = selectedDoc?.id === doc.id;
                        return (
                          <motion.button
                            layout
                            key={doc.id}
                            type="button"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            onClick={() => handleSelectDoc(doc.id)}
                            className={`w-full text-left p-3.5 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B466B] ${
                              isSelected
                                ? 'bg-[#F8F7F4] border-[#2B466B]'
                                : 'bg-white border-[#E6E4DE] hover:bg-[#FCFBF9]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-sm font-semibold text-[#111317] leading-snug">
                                {doc.title}
                              </span>
                              <span className="font-mono text-[11px] text-[#747A84] whitespace-nowrap shrink-0">
                                {doc.categoryLabel}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#4E535C] truncate">{doc.issuer}</p>
                            <div className="mt-2 flex items-center gap-2 text-xs text-[#747A84]">
                              <span>{doc.dateLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#9C7242] font-medium truncate">
                                {doc.statusText}
                              </span>
                            </div>
                          </motion.button>
                        );
                      })}
                    </AnimatePresence>
                  )}
                </div>
              </div>

              {/* Right Inspector: Animated Capability View */}
              <div className="lg:col-span-7 p-6 sm:p-7 bg-[#FCFBF9] flex flex-col justify-between gap-6">
                <AnimatePresence mode="wait">
                  {selectedDoc ? (
                    <motion.div
                      key={`${activeCapability}-${selectedDoc.id}-${scanPulseKey}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col gap-5"
                    >
                      {/* Capability Context Strip */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6E4DE]">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#2B466B]">
                          <span className="font-mono tabular-nums">{activeCapInfo.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{activeCapInfo.label} mode</span>
                        </div>
                        <span className="text-xs text-[#4E535C] font-mono tabular-nums">
                          {selectedDoc.fileType}
                        </span>
                      </div>

                      {/* Document Headline + Plain Summary */}
                      <div>
                        <h2 className="text-xl font-semibold text-[#111317] tracking-tight">
                          {selectedDoc.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#4E535C]">
                          {selectedDoc.plainSummary}
                        </p>
                      </div>

                      {/* Mode-Specific Interactive Output */}
                      {activeCapability === 'prepare' ? (
                        <div className="rounded-xl border border-[#E6E4DE] bg-white p-5">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-xs font-medium text-[#9C7242]">
                                Ready-to-submit packet
                              </p>
                              <h3 className="mt-1 text-base font-semibold text-[#111317]">
                                {selectedDoc.preparedPacket.packetTitle}
                              </h3>
                              <p className="mt-0.5 text-xs text-[#4E535C]">
                                Recipient: {selectedDoc.preparedPacket.recipient}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleAssemblePacket(selectedDoc.id)}
                              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B466B] ${
                                packetCompiled[selectedDoc.id]
                                  ? 'bg-[#F8F7F4] text-[#2B466B] border border-[#E6E4DE]'
                                  : 'bg-[#2B466B] text-white hover:bg-[#213756]'
                              }`}
                            >
                              {packetCompiled[selectedDoc.id]
                                ? 'Packet compiled'
                                : 'Assemble PDF packet'}
                            </button>
                          </div>

                          <ul className="mt-4 space-y-2.5 border-t border-[#E6E4DE] pt-4">
                            {selectedDoc.preparedPacket.checklist.map((item, idx) => (
                              <motion.li
                                key={item}
                                initial={{ opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.06, duration: 0.25 }}
                                className="flex items-center gap-2.5 text-sm text-[#111317]"
                              >
                                <Check className="w-4 h-4 text-[#2B466B] shrink-0" />
                                <span>{item}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <div className="relative rounded-xl border border-[#E6E4DE] bg-white p-5 overflow-hidden">
                          {/* Subtle animated extraction sweep */}
                          <motion.div
                            initial={{ y: -24, opacity: 0.7 }}
                            animate={{ y: 220, opacity: 0 }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#2B466B]/10 to-transparent"
                          />

                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-medium text-[#4E535C]">
                              {activeCapability === 'store' && 'Encrypted Vault Metadata'}
                              {activeCapability === 'understand' && 'Extracted Key Clauses & Figures'}
                              {activeCapability === 'retrieve' && 'Indexed Retrieval Anchors'}
                              {activeCapability === 'manage' && 'Tracked Household Timeline'}
                            </span>
                            <span className="font-mono text-xs text-[#9C7242] tabular-nums">
                              {selectedDoc.renewalDate}
                            </span>
                          </div>

                          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {selectedDoc.extractedFields.map((field, index) => (
                              <motion.div
                                key={field.label}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.04 * index, duration: 0.25 }}
                                className="p-3 rounded-lg bg-[#F8F7F4] border border-[#E6E4DE]/70"
                              >
                                <dt className="text-xs text-[#4E535C]">{field.label}</dt>
                                <dd className="mt-1 text-sm font-semibold text-[#111317] tabular-nums">
                                  {field.value}
                                </dd>
                              </motion.div>
                            ))}
                          </dl>
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
                      <p className="text-sm font-medium text-[#111317]">
                        Select a record on the left to inspect its structured fields.
                      </p>
                    </div>
                  )}
                </AnimatePresence>

                {/* Bottom Workbench Footer Strip */}
                <div className="pt-4 border-t border-[#E6E4DE] flex flex-wrap items-center justify-between gap-3 text-xs text-[#4E535C]">
                  <span>{activeCapInfo.outcome}</span>
                  <span className="font-mono text-[#2B466B] font-medium">
                    {activeCapInfo.metric}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
