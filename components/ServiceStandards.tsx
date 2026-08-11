"use client";

import { motion } from "motion/react";
import Image from "next/image";

export function ServiceStandards() {
  return (
    <section className="py-24 lg:py-36 bg-carbon text-white relative selection:bg-bronze selection:text-white overflow-hidden">
       {/* Background Image Layer */}
       <div className="absolute inset-0 z-0">
          <Image 
            src="https://picsum.photos/seed/pnk_standards_dark/1920/1080" 
            alt="Engineering Standards" 
            fill 
            className="object-cover opacity-10 mix-blend-luminosity" 
            referrerPolicy="no-referrer" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/90 to-transparent" />
       </div>

       <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="max-w-3xl">
             <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
             >
                <div className="flex items-center gap-4 mb-8">
                  <span className="font-playfair italic text-3xl text-bronze/40">05</span>
                  <span className="w-12 h-[1px] bg-bronze" />
                  <span className="text-bronze text-xs font-bold tracking-[0.4em] uppercase">The PNK Standard</span>
                </div>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-outfit font-light leading-[1.05] tracking-tighter mb-10">
                  Uncompromising <br/>
                  <span className="font-playfair italic font-medium text-bronze">Execution.</span>
                </h2>
                
                <div className="space-y-8">
                   <div className="flex gap-6 group">
                      <div className="text-bronze font-playfair italic text-2xl shrink-0 pt-0.5">01</div>
                      <div>
                         <h4 className="font-outfit text-xl mb-2 group-hover:text-bronze transition-colors">Material Integrity</h4>
                         <p className="text-white/50 font-light leading-relaxed">We source directly from certified manufacturers, ensuring every component meets structural grades without compromise or substitution.</p>
                      </div>
                   </div>
                   
                   <div className="w-full h-[1px] bg-white/5" />
                   
                   <div className="flex gap-6 group">
                      <div className="text-bronze font-playfair italic text-2xl shrink-0 pt-0.5">02</div>
                      <div>
                         <h4 className="font-outfit text-xl mb-2 group-hover:text-bronze transition-colors">Engineering Compliance</h4>
                         <p className="text-white/50 font-light leading-relaxed">Every structural element is cross-verified against architectural diagrams and municipal regulations before execution.</p>
                      </div>
                   </div>

                   <div className="w-full h-[1px] bg-white/5" />

                   <div className="flex gap-6 group">
                      <div className="text-bronze font-playfair italic text-2xl shrink-0 pt-0.5">03</div>
                      <div>
                         <h4 className="font-outfit text-xl mb-2 group-hover:text-bronze transition-colors">Timeline Precision</h4>
                         <p className="text-white/50 font-light leading-relaxed">Advanced scheduling and real-time site logistics prevent cascading delays, ensuring handover dates are respected.</p>
                      </div>
                   </div>
                </div>
             </motion.div>
          </div>
       </div>
    </section>
  );
}
