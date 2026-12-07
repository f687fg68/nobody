import { motion } from 'motion/react';
import { HardDrive, KeyRound, ShieldCheck } from 'lucide-react';

const TRUST_PRINCIPLES = [
  {
    icon: HardDrive,
    title: 'Local-first storage by default',
    detail:
      'Your scans, tax PDFs, and identity files reside in an encrypted vault folder on your own Mac, Windows, or Linux machine—never held hostage in a proprietary cloud.',
  },
  {
    icon: KeyRound,
    title: 'Hardware-backed passkey & biometric lock',
    detail:
      'Unlock your household archive with Apple Touch ID, Windows Hello, or a local hardware security key. Even nobody Labs cannot inspect your documents.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean open exports anytime',
    detail:
      'Export any folder or prepared packet back into standard PDFs and JSON metadata with one click, keeping your household paperwork portable for decades.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: 'Step 01',
    title: 'Drop or scan any document',
    text: 'Drag PDFs, phone photos, or email invoices into your desktop vault.',
  },
  {
    step: 'Step 02',
    title: 'Automatic understanding & indexing',
    text: 'PaperworkOS extracts issuers, amounts, dates, and renewal clauses locally.',
  },
  {
    step: 'Step 03',
    title: 'Retrieve or prepare in seconds',
    text: 'Answer bank requests, insurance claims, and renewals without re-typing.',
  },
];

export function SecuritySection() {
  return (
    <section id="security" className="scroll-mt-20 py-20 lg:py-24 bg-[#F8F7F4] border-y border-[#E6E4DE]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Privacy & Administration Thesis */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#9C7242] mb-2">Privacy &amp; Flow</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111317] text-balance">
              Private enough for passports. Calm enough for Sunday errands.
            </h2>
            <p className="mt-4 text-base text-[#4E535C] leading-relaxed">
              Personal documents carry your most sensitive family details. PaperworkOS runs directly
              on your desktop so intelligence comes to your files—rather than uploading your life to
              an ad-supported cloud.
            </p>

            <div className="mt-8 space-y-6">
              {TRUST_PRINCIPLES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#E6E4DE] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#2B466B]" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#111317]">{item.title}</h3>
                      <p className="mt-1 text-sm text-[#4E535C] leading-relaxed">{item.detail}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Three-Step Household Rhythm */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E6E4DE] bg-white p-8">
              <p className="text-xs font-medium text-[#4E535C] mb-6">
                How repetitive household admin disappears
              </p>

              <div className="space-y-6">
                {WORKFLOW_STEPS.map((wf, index) => (
                  <motion.div
                    key={wf.step}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="pb-6 last:pb-0 border-b last:border-b-0 border-[#E6E4DE]"
                  >
                    <span className="font-mono text-xs font-medium text-[#9C7242]">{wf.step}</span>
                    <h3 className="mt-1.5 text-lg font-semibold text-[#111317]">{wf.title}</h3>
                    <p className="mt-1.5 text-sm text-[#4E535C] leading-relaxed">{wf.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
