"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";

export function TestimonialSection() {
  return (
    <section className="py-16 md:py-24 bg-limestone text-carbon border-y border-carbon/5 selection:bg-bronze selection:text-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-24 relative z-10"
        >
          {/* Left: Quote */}
          <div className="w-full lg:w-2/3 relative">
             <div className="absolute -top-12 -left-6 text-[120px] font-playfair font-black text-carbon/[0.04] leading-none select-none pointer-events-none">
               &ldquo;
             </div>
             <div className="flex text-bronze mb-6 gap-1.5 relative z-10">
                {[1, 2, 3, 4, 5].map((i) => (
                   <Star key={i} size={16} fill="currentColor" />
                ))}
             </div>
             <blockquote className="text-2xl md:text-3xl lg:text-4xl font-playfair italic text-carbon leading-snug tracking-tight relative z-10">
                &quot;Trustworthy and completes the project on time without any delays. The attention to detail and structural integrity is unmatched.&quot;
             </blockquote>
          </div>
          
          {/* Right: Author */}
          <div className="w-full lg:w-1/3 flex flex-col items-start lg:items-end text-left lg:text-right border-t lg:border-t-0 lg:border-l border-carbon/10 pt-8 lg:pt-0 lg:pl-12">
             <div className="w-8 h-[1px] bg-bronze mb-6" />
             <div className="text-carbon font-outfit font-medium text-sm uppercase tracking-[0.2em] mb-2">
                Verified Client
             </div>
             <div className="text-slate font-light text-sm mb-6">
                Residential Construction, Hyderabad
             </div>
             
             <div className="text-[9px] text-slate/50 max-w-xs leading-relaxed uppercase tracking-wider font-medium">
                * Verified performance. PNK invites prospects to review real work and relevant references.
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
