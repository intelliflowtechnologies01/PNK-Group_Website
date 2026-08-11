"use client";

import { motion } from "motion/react";
import Image from "next/image";

export function AboutStory() {
  return (
    <section className="py-24 lg:py-36 bg-limestone text-carbon relative selection:bg-bronze selection:text-white border-y border-carbon/5 overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#09131c04_1px,transparent_1px),linear-gradient(to_bottom,#09131c04_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Large decorative number */}
      <div className="absolute top-24 right-8 lg:right-24 text-[200px] lg:text-[280px] font-playfair font-black text-carbon/[0.03] leading-none select-none pointer-events-none">
        01
      </div>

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
              <span className="font-playfair italic text-3xl text-bronze/40">01</span>
              <span className="w-12 h-[1px] bg-bronze" />
              <span className="text-bronze text-xs font-bold tracking-[0.4em] uppercase">Foundation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-outfit font-light leading-[1.05] tracking-tighter">
              Our <br />
              <span className="font-playfair italic font-medium text-bronze">Story.</span>
            </h2>
          </motion.div>
        </div>

        {/* Asymmetric Image + Content */}
        <div className="relative">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-0">

            {/* Left: Large image — spans 7 cols */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 relative"
            >
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[520px] overflow-hidden shadow-premium-lg group">
                <Image
                  src="https://picsum.photos/seed/pnk_story_origin/1200/900"
                  alt="PNK Construction Work"
                  fill
                  className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon/40 via-transparent to-transparent" />
                {/* Image label */}
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-carbon">Est. 2006 · Hyderabad</span>
                </div>
              </div>

              {/* Floating detail image — overlaps bottom-right */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute -bottom-8 -right-4 lg:-right-8 w-40 lg:w-52 aspect-[3/4] overflow-hidden shadow-premium-lg border-4 border-white z-10"
              >
                <Image
                  src="https://picsum.photos/seed/pnk_about_detail/400/500"
                  alt="Construction detail"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </motion.div>

            {/* Right: Content card — overlaps image, spans 5 cols */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative z-10 lg:-ml-16 lg:mt-12"
            >
              <div className="bg-white border border-concrete shadow-premium-lg p-8 lg:p-10">
                <div className="space-y-6">
                  <p className="text-slate font-light leading-relaxed">
                    Founded in 2006, PNK Constructions was built on a simple premise: Hyderabad needed a dependable, highly-disciplined local partner capable of executing complex physical construction with absolute material integrity and transparent management.
                  </p>

                  {/* Pull quote */}
                  <div className="relative pl-6 border-l-[3px] border-bronze">
                    <p className="font-playfair italic text-lg leading-relaxed text-carbon/80">
                      With nearly two decades of legacy and over 600+ public ratings backing our credibility, we exist to eliminate the friction between architectural vision and ground-level execution.
                    </p>
                  </div>

                  <p className="text-slate font-light leading-relaxed">
                    Today, as the single authoritative PNK presence in the region, we focus on delivering elite residential, commercial, and specialised civil projects across Hyderabad—always prioritising scope clarity, material integrity, and execution quality over rapid expansion.
                  </p>
                </div>

                {/* Stats */}
                <div className="mt-8 pt-6 border-t border-concrete grid grid-cols-3 gap-4">
                  {[
                    { value: "600+", label: "Public Ratings" },
                    { value: "19+", label: "Years Legacy" },
                    { value: "100%", label: "In-House Team" },
                  ].map((stat, i) => (
                    <div key={i} className="text-center">
                      <div className="text-xl font-playfair font-medium text-carbon mb-1">{stat.value}</div>
                      <div className="text-[9px] font-bold tracking-[0.15em] uppercase text-bronze">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}
