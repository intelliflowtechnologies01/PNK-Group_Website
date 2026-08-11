"use client";

import { motion } from "motion/react";
import { CheckCircle2, Star } from "lucide-react";

const principles = [
  { title: "Scope Before Promise", desc: "We define the exact deliverables before making commitments on timeline or cost." },
  { title: "Quality Visible in Details", desc: "We believe true quality is found in the finishing and structural integrity, not just the facade." },
  { title: "Decisions Documented", desc: "Every change and approval is recorded to prevent ambiguity during execution." },
  { title: "Respect for the Property", desc: "We treat your investment with care, especially during complex renovation work." },
  { title: "Accountability", desc: "We stand by our work from the foundation to the final handover." },
];

export function AboutPrinciples() {
  return (
    <section className="py-24 lg:py-36 bg-white text-carbon relative selection:bg-bronze selection:text-white overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#09131c04_1px,transparent_1px),linear-gradient(to_bottom,#09131c04_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Large decorative number */}
      <div className="absolute top-24 right-8 lg:right-24 text-[200px] lg:text-[280px] font-playfair font-black text-carbon/[0.03] leading-none select-none pointer-events-none">
        02
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="w-8 h-[1px] bg-bronze" />
              <span className="text-bronze text-xs font-bold tracking-[0.4em] uppercase">Code of Conduct</span>
              <span className="w-8 h-[1px] bg-bronze" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-outfit font-light tracking-tighter leading-[1.05]">
              Operating <br />
              <span className="font-playfair italic font-medium text-bronze">Principles.</span>
            </h2>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((principle, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-limestone border border-carbon/5 p-8 hover:shadow-premium hover:border-bronze/20 transition-all duration-500"
            >
              {/* Hover accent line */}
              <div className="w-full h-[2px] bg-transparent group-hover:bg-bronze mb-6 transition-colors duration-500" />
              <div className="w-12 h-12 rounded-full bg-white border border-carbon/10 flex items-center justify-center mb-5 group-hover:border-bronze/30 group-hover:bg-bronze/5 transition-all duration-500">
                <CheckCircle2 size={18} className="text-bronze" />
              </div>
              <h3 className="text-lg font-outfit font-medium text-carbon mb-3 group-hover:text-bronze transition-colors duration-300">
                {principle.title}
              </h3>
              <p className="text-slate text-sm font-light leading-relaxed">
                {principle.desc}
              </p>
            </motion.div>
          ))}

          {/* Rating Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 5 * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="bg-carbon text-white border border-carbon/5 p-8 flex flex-col justify-center"
          >
            <div className="flex text-bronze mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
            </div>
            <h3 className="text-2xl font-playfair italic font-medium mb-3">4.9 Public Rating</h3>
            <p className="text-white/50 font-light text-sm leading-relaxed mb-5">
              Based on publicly available directory ratings. We invite prospective clients to review our real work and discuss relevant project references.
            </p>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-bronze">
              Verified Integrity
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
