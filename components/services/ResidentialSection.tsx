"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight, CheckCircle2, Home } from "lucide-react";

export function ResidentialSection() {
  return (
    <section id="residential" className="py-24 lg:py-36 bg-white text-carbon relative overflow-hidden selection:bg-bronze selection:text-white scroll-mt-24">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#09131c04_1px,transparent_1px),linear-gradient(to_bottom,#09131c04_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Large decorative number */}
      <div className="absolute top-24 right-8 lg:right-24 text-[200px] lg:text-[280px] font-playfair font-black text-carbon/[0.03] leading-none select-none pointer-events-none">
        01
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">

        {/* Section Header — offset left */}
        <div className="max-w-3xl mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-playfair italic text-3xl text-bronze/40">01</span>
              <span className="w-12 h-[1px] bg-bronze" />
              <span className="text-bronze text-xs font-bold tracking-[0.4em] uppercase">Residential Construction</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-outfit font-light leading-[1.05] tracking-tighter mb-6">
              Homes built with <br />
              <span className="font-playfair italic font-medium text-bronze">absolute precision.</span>
            </h2>
            <p className="text-slate text-lg font-light leading-relaxed max-w-xl">
              Every residence is a singular expression of the client&apos;s vision. From foundation to finishing, we manage every detail with uncompromising quality standards.
            </p>
          </motion.div>
        </div>

        {/* Asymmetric Image + Content Composition */}
        <div className="relative">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-0">

            {/* Left: Large hero image — bleeds off left edge, spans 7 cols */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 relative"
            >
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[560px] overflow-hidden shadow-premium-lg group">
                <Image
                  src="https://picsum.photos/seed/pnk_res_main_v2/1200/800"
                  alt="Premium residential villa construction"
                  fill
                  className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon/40 via-transparent to-transparent" />
                {/* Image label */}
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-carbon">Villas · Independent Houses</span>
                </div>
              </div>

              {/* Floating detail image — overlaps bottom-right of hero */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute -bottom-8 -right-4 lg:-right-8 w-40 lg:w-52 aspect-[3/4] overflow-hidden shadow-premium-lg border-4 border-white z-10"
              >
                <Image
                  src="https://picsum.photos/seed/pnk_res_detail_v2/400/500"
                  alt="Residential interior detail"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </motion.div>

            {/* Right: Content card — overlaps image slightly on desktop, spans 5 cols */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative z-10 lg:-ml-16 lg:mt-16"
            >
              <div className="bg-white border border-concrete shadow-premium-lg p-8 lg:p-10">
                {/* Icon header */}
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-concrete">
                  <div className="w-12 h-12 rounded-full bg-bronze/10 flex items-center justify-center">
                    <Home size={20} className="text-bronze" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-bronze">Deliverables</div>
                    <div className="text-sm font-medium text-carbon">What we deliver</div>
                  </div>
                </div>

                {/* Deliverables list */}
                <ul className="space-y-4 mb-8">
                  {[
                    "Custom floor plan & elevation design",
                    "Structural engineering & foundation work",
                    "Premium material selection & sourcing",
                    "Vastu-compliant spatial planning",
                    "Interior design & fit-out coordination",
                    "Landscaping & exterior finishing",
                  ].map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 size={16} className="text-bronze shrink-0 mt-0.5" />
                      <span className="text-slate text-sm font-light leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="pt-6 border-t border-concrete">
                  <Button asChild className="rounded-full bg-carbon text-white hover:bg-bronze hover:text-white transition-all duration-500 px-8 py-6 h-auto group overflow-hidden relative w-full">
                    <Link href="/contact">
                      <span className="relative z-10 flex items-center justify-center gap-3 tracking-[0.15em] uppercase text-xs font-bold">
                        Discuss Your Home
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                      <div className="absolute inset-0 bg-bronze translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 lg:mt-20 grid grid-cols-3 gap-8 border-t border-concrete pt-8"
        >
          {[
            { value: "50+", label: "Homes Delivered" },
            { value: "15+", label: "Years Experience" },
            { value: "4.9", label: "Client Rating" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl lg:text-3xl font-playfair font-medium text-carbon mb-1">{stat.value}</div>
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-bronze">{stat.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
