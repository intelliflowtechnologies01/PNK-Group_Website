"use client";

import { motion } from "motion/react";
import Image from "next/image";

export function ContactHero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-carbon text-white overflow-hidden selection:bg-bronze selection:text-white pt-24 pb-12">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />
      
      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 w-full">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 relative z-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
                <span className="w-12 h-[1px] bg-bronze" /> Project Initiation
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-[85px] font-outfit font-light leading-[1.05] tracking-tighter mb-8">
                Initiate <br/>
                <span className="font-playfair italic font-medium text-bronze">Dialogue.</span>
              </h1>
              
              <p className="text-lg text-white/60 font-light leading-relaxed max-w-md mb-12">
                A better outcome starts with a properly structured discussion. Share your requirements, and we&apos;ll outline the operational pathway.
              </p>

              <div className="flex items-center gap-12 border-t border-white/10 pt-8">
                <div>
                  <div className="text-3xl font-playfair text-white mb-1">HQ</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 font-medium">Moula Ali, Hyd</div>
                </div>
                <div className="w-[1px] h-12 bg-white/10" />
                <div>
                  <div className="text-3xl font-playfair text-white mb-1">48h</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 font-medium">Response SLA</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Premium Image Block */}
          <div className="w-full lg:w-1/2 relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full aspect-[4/5] lg:aspect-square bg-carbon p-4 border border-white/10 shadow-2xl"
            >
              <div className="relative w-full h-full overflow-hidden">
                <Image 
                  src="https://picsum.photos/seed/pnk_contact_hero/1200/1200" 
                  alt="PNK Architectural Consultation" 
                  fill 
                  className="object-cover scale-105 hover:scale-100 transition-transform duration-[3s] grayscale-[0.2] hover:grayscale-0" 
                  referrerPolicy="no-referrer" 
                  priority
                />
                {/* Subtle Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Element */}
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="absolute -left-4 lg:-left-8 bottom-12 bg-carbon/90 backdrop-blur-md p-5 lg:p-6 border border-white/10 shadow-2xl hidden sm:block z-30"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-bronze/30 flex items-center justify-center shrink-0">
                    <span className="w-2 h-2 rounded-full bg-bronze animate-pulse" />
                  </div>
                  <div>
                    <div className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-white mb-1">Intake</div>
                    <div className="text-[9px] lg:text-[10px] text-white/50 tracking-wider">Actively accepting briefs</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Ambient Large Text */}
      <div className="absolute bottom-0 right-0 text-[12vw] font-playfair font-black text-white/[0.02] leading-none select-none pointer-events-none translate-y-1/4">
        CONTACT
      </div>
    </section>
  );
}
