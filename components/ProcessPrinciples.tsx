"use client";

import { motion } from "motion/react";
import { MessageSquare, AlertCircle } from "lucide-react";

export function ProcessPrinciples() {
  return (
    <section className="py-24 lg:py-36 bg-carbon text-white relative selection:bg-bronze selection:text-white">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">

        {/* Section Header */}
        <div className="mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-playfair italic text-3xl text-bronze/40">02</span>
              <span className="w-12 h-[1px] bg-bronze" />
              <span className="text-bronze text-xs font-bold tracking-[0.4em] uppercase">Our Commitments</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-outfit font-light leading-[1.05] tracking-tighter">
              How we <br />
              <span className="font-playfair italic font-medium text-bronze">operate.</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 lg:p-10 hover:border-bronze/30 hover:shadow-premium transition-all duration-500 group"
          >
            <div className="w-14 h-14 rounded-full border border-bronze/30 flex items-center justify-center mb-6 group-hover:bg-bronze/10 transition-colors duration-500">
              <MessageSquare size={22} className="text-bronze" />
            </div>
            <h3 className="text-xl font-outfit font-medium text-white mb-4 group-hover:text-bronze transition-colors duration-300">
              Communication Promise
            </h3>
            <p className="text-white/50 font-light leading-relaxed">
              We believe in structured, predictable updates rather than chaotic ad-hoc messaging. Your designated point of contact will provide regular milestone updates, site photographs, and clear escalation paths for urgent decisions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 lg:p-10 hover:border-bronze/30 hover:shadow-premium transition-all duration-500 group"
          >
            <div className="w-14 h-14 rounded-full border border-bronze/30 flex items-center justify-center mb-6 group-hover:bg-bronze/10 transition-colors duration-500">
              <AlertCircle size={22} className="text-bronze" />
            </div>
            <h3 className="text-xl font-outfit font-medium text-white mb-4 group-hover:text-bronze transition-colors duration-300">
              Change Transparency
            </h3>
            <p className="text-white/50 font-light leading-relaxed">
              Construction realities sometimes necessitate changes. At PNK, any deviation from the agreed scope—whether client-requested or site-mandated—is documented, estimated, and approved before execution. No surprise costs at handover.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
