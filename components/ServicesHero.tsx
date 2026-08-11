"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

export function ServicesHero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-carbon text-white overflow-hidden selection:bg-bronze selection:text-white pt-28 pb-16">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-bronze" /> Core Expertise
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-outfit font-light leading-[1.05] tracking-tighter mb-8">
              Building <br />
              <span className="font-playfair italic font-medium text-bronze">Homes & Beyond.</span>
            </h1>

            <p className="text-lg text-white/50 font-light leading-relaxed max-w-md mb-10">
              From precision-driven premium residential homes to expansive commercial structures. Our execution spans the entire spectrum of high-end construction and architectural translation.
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-10 border-t border-white/10 pt-8">
              <div>
                <div className="text-3xl font-playfair text-white mb-1">03</div>
                <div className="text-[10px] uppercase tracking-widest text-white/40">Core Sectors</div>
              </div>
              <div className="w-[1px] h-10 bg-white/10" />
              <div>
                <div className="text-3xl font-playfair text-white mb-1">100%</div>
                <div className="text-[10px] uppercase tracking-widest text-white/40">In-House Execution</div>
              </div>
            </div>
          </motion.div>

          {/* Image Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src="https://picsum.photos/seed/pnk_premium_home_build/1200/900"
                alt="Premium Home Construction"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -bottom-5 left-6 bg-carbon/90 backdrop-blur-md border border-white/10 shadow-2xl px-5 py-4 z-10"
            >
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-bronze" />
                <div>
                  <div className="text-[10px] font-bold tracking-widest uppercase text-white">Active Focus</div>
                  <div className="text-[9px] text-white/40 tracking-wider">Premium Residential & Commercial</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={18} className="text-white/20" />
        </motion.div>
      </div>
    </section>
  );
}
