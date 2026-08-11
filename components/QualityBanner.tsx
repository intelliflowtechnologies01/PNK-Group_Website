"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ShieldCheck, Scale, FileSignature, CheckCircle } from "lucide-react";

const features = [
  {
    title: "Transparent Sourcing",
    desc: "Every material choice is documented with exact specifications and origin.",
    icon: ShieldCheck
  },
  {
    title: "Stage-wise Inspections",
    desc: "Rigorous quality tollgates at every structural and aesthetic milestone.",
    icon: CheckCircle
  },
  {
    title: "Structural Adherence",
    desc: "Zero deviation from approved engineering and architectural drawings.",
    icon: Scale
  },
  {
    title: "Documented Progress",
    desc: "Continuous visual and technical reporting from site to stakeholders.",
    icon: FileSignature
  }
];

export function QualityBanner() {
  return (
    <section className="py-24 lg:py-40 bg-white text-carbon relative overflow-hidden selection:bg-bronze selection:text-white">
      {/* Architectural Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-center">
          
          {/* Left: Premium Image Layout */}
          <div className="w-full lg:w-1/2 relative">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="relative aspect-[4/5] bg-carbon/5 p-4 lg:p-6 shadow-2xl z-10"
             >
                <div className="relative w-full h-full overflow-hidden">
                  <Image 
                    src="https://picsum.photos/seed/pnk_quality_elite/1000/1200" 
                    alt="Construction Quality Detail" 
                    fill 
                    className="object-cover transition-transform duration-[2s] hover:scale-105" 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute inset-0 bg-carbon/10 transition-colors duration-700" />
                </div>
             </motion.div>

             {/* Offset Decor Element */}
             <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
               className="absolute -bottom-10 -right-6 lg:-right-20 bg-limestone p-8 border border-carbon/10 shadow-xl z-20 max-w-[280px]"
             >
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-10 h-10 bg-bronze flex items-center justify-center text-white shrink-0">
                      <ShieldCheck size={20} />
                   </div>
                   <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-carbon">
                      Certified <br/> Standard
                   </div>
                </div>
                <p className="text-sm font-light text-slate">
                   We do not compromise on structural fundamentals or hide behind vague specifications.
                </p>
             </motion.div>
          </div>

          {/* Right: Text Content */}
          <div className="w-full lg:w-1/2 pt-10 lg:pt-0">
             <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
             >
                <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
                  <span className="w-12 h-[1px] bg-bronze" /> Standards
                </div>
                <h2 className="text-5xl md:text-6xl lg:text-[70px] font-outfit font-light leading-[1] tracking-tighter mb-8">
                   Built on <br/>
                   <span className="font-playfair italic font-medium text-bronze">Quality & Clarity.</span>
                </h2>
                <p className="text-slate text-lg font-light leading-relaxed mb-16">
                   Every material choice, planning decision, and finishing detail is documented and executed to meet exact standards. We build with complete transparency and relentless precision.
                </p>
             </motion.div>

             {/* Features List */}
             <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
                {features.map((feature, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.2 + (i * 0.1), ease: [0.16, 1, 0.3, 1] }}
                     className="group"
                   >
                      <div className="flex items-start gap-4 mb-4">
                         <div className="w-8 h-8 rounded-full border border-carbon/20 flex items-center justify-center shrink-0 group-hover:border-bronze group-hover:bg-bronze transition-colors duration-300">
                           <feature.icon size={14} className="text-carbon group-hover:text-white transition-colors duration-300" />
                         </div>
                         <h4 className="text-lg font-outfit font-medium text-carbon group-hover:text-bronze transition-colors leading-tight mt-1.5">
                            {feature.title}
                         </h4>
                      </div>
                      <p className="text-slate font-light text-sm leading-relaxed pl-12">
                         {feature.desc}
                      </p>
                   </motion.div>
                ))}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
