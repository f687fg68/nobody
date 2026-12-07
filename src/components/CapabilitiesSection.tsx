import { motion } from 'motion/react';
import { CAPABILITIES } from '../data/paperworkOsData';

export function CapabilitiesSection() {
  const [store, understand, retrieve, manage, prepare] = CAPABILITIES;

  return (
    <section id="capabilities" className="scroll-mt-20 py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#9C7242] mb-2">Core Architecture</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111317] text-balance">
            Five quiet systems that replace household filing cabinets.
          </h2>
          <p className="mt-4 text-base text-[#4E535C] leading-relaxed">
            Built to handle leases, tax statements, medical claims, warranties, and family
            identification without manual folder hierarchies.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 01. Store — Col Span 7 */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl border border-[#E6E4DE] bg-[#F8F7F4] p-8 flex flex-col justify-between gap-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#4E535C] mb-4">
                <span>
                  {store.index}. {store.label}
                </span>
                <span className="font-mono text-[#2B466B]">{store.metric}</span>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-[#111317]">
                {store.headline}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#4E535C] leading-relaxed max-w-xl">
                {store.description}
              </p>
            </div>

            {/* Subtle Animated Layer Stack Visual */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {['Leases & Deeds', 'Tax & Payroll', 'Identity & Health'].map((folder, index) => (
                <motion.div
                  key={folder}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-xl bg-white border border-[#E6E4DE] p-4"
                >
                  <div className="h-1.5 w-8 rounded-full bg-[#2B466B]/20 mb-3" />
                  <p className="text-xs font-semibold text-[#111317]">{folder}</p>
                  <p className="mt-1 font-mono text-[11px] text-[#747A84] tabular-nums">
                    AES-256 · 0{index + 1}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.article>

          {/* 02. Understand — Col Span 5 */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.35, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl border border-[#E6E4DE] bg-white p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#4E535C] mb-4">
                <span>
                  {understand.index}. {understand.label}
                </span>
                <span className="font-mono text-[#9C7242]">{understand.metric}</span>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-[#111317]">
                {understand.headline}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#4E535C] leading-relaxed">
                {understand.description}
              </p>
            </div>

            <div className="rounded-xl bg-[#F8F7F4] border border-[#E6E4DE] p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#4E535C]">Notice window</span>
                <span className="font-mono font-medium text-[#111317] tabular-nums">
                  60 days prior
                </span>
              </div>
              <div className="h-px bg-[#E6E4DE]" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#4E535C]">Annual rent cap</span>
                <span className="font-mono font-medium text-[#2B466B] tabular-nums">+4.0% max</span>
              </div>
              <div className="h-px bg-[#E6E4DE]" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#4E535C]">Escrow reference</span>
                <span className="font-mono font-medium text-[#111317] tabular-nums">#8841-NB</span>
              </div>
            </div>
          </motion.article>

          {/* 03, 04, 05 — Bottom Row (4 cols each) */}
          {[retrieve, manage, prepare].map((cap, idx) => (
            <motion.article
              key={cap.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.35, delay: 0.06 + idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 rounded-2xl border border-[#E6E4DE] bg-white p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#4E535C] mb-4">
                  <span>
                    {cap.index}. {cap.label}
                  </span>
                  <span className="font-mono text-[#2B466B]">{cap.metric}</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-[#111317]">
                  {cap.headline}
                </h3>
                <p className="mt-3 text-sm text-[#4E535C] leading-relaxed">{cap.description}</p>
              </div>
              <p className="pt-4 border-t border-[#E6E4DE] text-xs font-medium text-[#111317]">
                {cap.outcome}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
