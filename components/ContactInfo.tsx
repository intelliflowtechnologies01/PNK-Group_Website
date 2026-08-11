"use client";

import { motion } from "motion/react";
import { MapPin, CheckCircle2, Clock } from "lucide-react";

export function ContactInfo() {
  return (
    <section className="py-24 lg:py-32 bg-white border-t border-carbon/10">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Map / Address block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-full border border-carbon/20 flex items-center justify-center">
                 <MapPin size={18} className="text-bronze" />
              </div>
              <h3 className="text-2xl font-outfit font-medium text-carbon">Headquarters</h3>
            </div>
            
            <p className="text-slate font-light text-lg mb-8 leading-relaxed max-w-sm">
              Plot No. 108, Venkateswara Nagar Colony,<br />
              Meerpet, H B Colony, Moula Ali,<br />
              Secunderabad, Hyderabad - 500040<br />
              Telangana, India
            </p>
            
            {/* Minimalist Map Placeholder (or embed) */}
            <div className="aspect-[16/9] bg-limestone border border-carbon/10 relative overflow-hidden group">
               <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/pnk_map_abstract/800/600')] bg-cover bg-center opacity-30 grayscale group-hover:grayscale-0 transition-all duration-700" />
               <div className="absolute inset-0 flex items-center justify-center backdrop-blur-[2px]">
                 <div className="bg-white/90 backdrop-blur-md px-6 py-3 border border-carbon/10 text-sm font-medium tracking-widest uppercase flex items-center gap-2 shadow-xl">
                   <MapPin size={14} className="text-bronze" />
                   View on Maps
                 </div>
               </div>
            </div>

            <div className="mt-6 flex items-center gap-3 text-slate font-light text-sm">
               <Clock size={16} className="text-carbon/40" />
               <span>Standard operating hours: Monday – Saturday, 09:00 – 18:00 IST</span>
            </div>
          </motion.div>
          
          {/* Preparation Checklist */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-limestone p-10 lg:p-16 border border-carbon/5"
          >
            <h3 className="text-3xl font-outfit font-medium text-carbon mb-4">Preparation Checklist</h3>
            <p className="text-slate font-light mb-10 leading-relaxed">
              To ensure our first consultation is highly productive, we recommend having the following information available:
            </p>
            
            <ul className="space-y-6">
              {[
                "Exact site location and dimensions",
                "Approximate required built-up area",
                "Primary project type and usage intent",
                "Any existing architectural or structural drafts",
                "Target commencement timeline",
                "Current site condition context (for renovations)"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-1 bg-white rounded-full p-1 border border-carbon/10">
                    <CheckCircle2 size={16} className="text-bronze" />
                  </div>
                  <span className="text-carbon/80 text-lg font-light leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
