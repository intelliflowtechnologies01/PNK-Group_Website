"use client";

import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";

const faqs = [
  { q: "When is a site visit required?", a: "A site visit is essential before finalizing any binding quotation. We conduct this after our initial requirement call confirms we are a good fit for your project." },
  { q: "What information is needed for an estimate?", a: "For accurate estimates, we need finalized architectural/structural drawings, desired material specifications, and a clear understanding of the site's current condition." },
  { q: "How are client changes handled?", a: "Changes are treated as a 'Variation Order'. We assess the cost and timeline impact, provide documentation, and proceed only upon your written approval." },
  { q: "How are progress and approvals communicated?", a: "Through agreed channels—typically structured email updates for approvals and documentation, with WhatsApp or scheduled calls for day-to-day site coordination." },
  { q: "What happens at handover?", a: "We conduct a joint walkthrough using a completion checklist. Any minor snags are recorded and rectified before final sign-off and transfer of relevant documentation." }
];

export function ProcessFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 lg:py-36 bg-white text-carbon relative selection:bg-bronze selection:text-white">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#09131c04_1px,transparent_1px),linear-gradient(to_bottom,#09131c04_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">

          {/* Header */}
          <div className="w-full lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="sticky top-32"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="font-playfair italic text-3xl text-bronze/40">03</span>
                <span className="w-12 h-[1px] bg-bronze" />
                <span className="text-bronze text-xs font-bold tracking-[0.4em] uppercase">Clarifications</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-light tracking-tighter leading-[1.05] mb-6">
                Process <br/>
                <span className="font-playfair italic font-medium text-bronze">Questions.</span>
              </h2>
              <p className="text-slate font-light leading-relaxed max-w-sm">
                Clear expectations are the foundation of a successful construction partnership.
              </p>
            </motion.div>
          </div>

          {/* Accordion */}
          <div className="w-full lg:w-2/3">
            <div className="border-t border-carbon/10">
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-carbon/10"
                  >
                    <button
                      className="w-full py-6 flex items-center justify-between text-left group"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      aria-expanded={isOpen}
                    >
                      <span className={`text-lg lg:text-xl font-outfit font-medium pr-8 transition-colors ${isOpen ? "text-bronze" : "text-carbon group-hover:text-bronze"}`}>
                        {faq.q}
                      </span>
                      <div className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? "border-bronze bg-bronze text-white rotate-45" : "border-carbon/20 text-carbon group-hover:border-bronze group-hover:text-bronze"}`}>
                        <Plus size={18} />
                      </div>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-slate/70 font-light text-base leading-relaxed max-w-2xl">
                        {faq.a}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
