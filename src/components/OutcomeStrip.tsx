import { motion } from 'motion/react';
import { HOUSEHOLD_OUTCOMES } from '../data/paperworkOsData';

export function OutcomeStrip() {
  return (
    <section aria-label="Household impact metrics" className="border-y border-[#E6E4DE] bg-[#FCFBF9]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {HOUSEHOLD_OUTCOMES.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-1.5"
            >
              <span className="text-xs font-medium text-[#4E535C]">{item.label}</span>
              <span className="text-3xl font-semibold tracking-tight text-[#111317] tabular-nums">
                {item.value}
              </span>
              <p className="text-sm text-[#4E535C] leading-relaxed">{item.context}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
