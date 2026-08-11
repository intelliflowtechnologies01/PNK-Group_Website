"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowDown } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { company } from "@/content/company";

export function HeroSplit() {
  const [hoveredSide, setHoveredSide] = useState<"left" | "right" | null>(null);

  return (
    <section className="relative w-full h-screen min-h-[680px] overflow-hidden bg-carbon">

      {/* ═══════════════════════════════════════════════ */}
      {/* LEFT PANEL — Residential (Light) — wider at top */}
      {/* Clip-path: full width at top, narrows to left at bottom */}
      {/* ═══════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 z-10 overflow-hidden bg-limestone cursor-pointer"
        onMouseEnter={() => setHoveredSide("left")}
        onMouseLeave={() => setHoveredSide(null)}
        style={{
          clipPath: "polygon(0 0, 70% 0, 30% 100%, 0 100%)",
        }}
      >
        {/* Background Image */}
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hoveredSide === "left" ? 1.05 : 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Image
            src="https://picsum.photos/seed/pnkhero_residential_v3/1920/1080"
            alt="PNK Constructions — Residential Construction"
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-limestone/90 via-limestone/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-limestone/70 via-transparent to-limestone/30" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center px-8 sm:px-12 lg:px-16 xl:px-20 pt-24 pb-24 lg:pt-28 lg:pb-28">
          <div className="max-w-md">

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-10 h-[1px] bg-bronze" />
              <span className="text-bronze text-[11px] font-bold tracking-[0.3em] uppercase">
                Residential
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-outfit font-light leading-[1.05] tracking-tighter text-carbon mb-6 text-4xl sm:text-5xl lg:text-5xl xl:text-6xl"
            >
              Built with<br />
              <span className="font-playfair italic font-medium text-bronze">precision.</span>
            </motion.h2>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-slate text-base lg:text-[17px] font-light leading-relaxed mb-10 max-w-sm"
            >
              Bespoke residential construction shaped around your site, vision, and absolute quality expectations.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Button asChild className="rounded-full bg-carbon text-white hover:bg-bronze hover:text-white transition-all duration-500 px-7 py-3.5 h-auto group overflow-hidden relative">
                <Link href="/services#residential">
                  <span className="relative z-10 flex items-center gap-2.5 tracking-[0.2em] uppercase text-[10px] font-bold">
                    Explore Residential
                    <ArrowRight size={13} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-bronze translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════ */}
      {/* RIGHT PANEL — Commercial (Dark) — wider at bottom */}
      {/* Clip-path: narrows from right at top, full width at bottom */}
      {/* ═══════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 z-10 overflow-hidden bg-carbon cursor-pointer"
        onMouseEnter={() => setHoveredSide("right")}
        onMouseLeave={() => setHoveredSide(null)}
        style={{
          clipPath: "polygon(100% 0, 100% 100%, 30% 100%, 70% 0)",
        }}
      >
        {/* Background Image */}
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hoveredSide === "right" ? 1.05 : 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Image
            src="https://picsum.photos/seed/pnkhero_commercial_v3/1920/1080"
            alt="PNK Constructions — Commercial Construction"
            fill
            className="object-cover opacity-60"
            priority
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-l from-carbon/95 via-carbon/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/70 via-transparent to-carbon/40" />

        {/* Subtle grid texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center px-8 sm:px-12 lg:px-16 xl:px-20 pt-24 pb-24 lg:pt-28 lg:pb-28">
          <div className="max-w-md ml-auto text-right">

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-end gap-3 mb-6"
            >
              <span className="text-bronze text-[11px] font-bold tracking-[0.3em] uppercase">
                Commercial
              </span>
              <span className="w-10 h-[1px] bg-bronze" />
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-outfit font-light leading-[1.05] tracking-tighter text-white mb-6 text-4xl sm:text-5xl lg:text-5xl xl:text-6xl"
            >
              Managed with<br />
              <span className="font-playfair italic font-medium text-bronze">clarity.</span>
            </motion.h2>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-white/60 text-base lg:text-[17px] font-light leading-relaxed mb-10 max-w-sm ml-auto"
            >
              Precision-engineered commercial spaces designed for scale, functionality, and performance.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Button asChild className="rounded-full bg-bronze text-white hover:bg-white hover:text-carbon transition-all duration-500 px-7 py-3.5 h-auto group overflow-hidden relative">
                <Link href="/services#commercial">
                  <span className="relative z-10 flex items-center gap-2.5 tracking-[0.2em] uppercase text-[10px] font-bold">
                    Explore Commercial
                    <ArrowRight size={13} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════ */}
      {/* CENTER BADGE — at the diagonal intersection point */}
      {/* ═══════════════════════════════════════════════ */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none hidden lg:block">
        <motion.div
          animate={{
            x: hoveredSide === "left" ? "2vw" : hoveredSide === "right" ? "-2vw" : "0vw",
          }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative w-20 h-20 xl:w-24 xl:h-24 rounded-full bg-carbon/95 backdrop-blur-md border border-white/15 flex items-center justify-center flex-col shadow-2xl">
            <div className="absolute inset-0 rounded-full border border-bronze/30" />
            <div className="absolute -inset-1 rounded-full border border-bronze/10" />
            <span className="font-outfit font-bold text-xl xl:text-2xl text-white relative z-10">PNK</span>
            <span className="text-bronze text-[7px] xl:text-[8px] tracking-[0.3em] uppercase mt-0.5 relative z-10">
              Est. {company.foundedYear}
            </span>
          </div>
        </motion.div>
      </div>

      {/* ═══════════════════════════════════════════════ */}
      {/* BOTTOM STATS BAR — spans full width */}
      {/* ═══════════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-0 right-0 z-20 hidden md:block"
      >
        <div className="bg-carbon/80 backdrop-blur-md border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-bronze" />
              <span className="text-white/50 text-[10px] font-bold tracking-[0.3em] uppercase">
                {company.tagline}
              </span>
            </div>
            <div className="flex items-center gap-10">
              <div className="text-center">
                <div className="text-2xl font-playfair font-medium text-white leading-none">{company.stats.yearsExperience}</div>
                <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-bronze mt-1.5">Years</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <div className="text-2xl font-playfair font-medium text-white leading-none">{company.stats.projectsDelivered}</div>
                <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-bronze mt-1.5">Projects</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <div className="text-2xl font-playfair font-medium text-white leading-none">{company.stats.sqftConstructed}</div>
                <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-bronze mt-1.5">Sq.Ft</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator — mobile only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 pointer-events-none md:hidden"
      >
        <span className="text-[8px] font-bold tracking-[0.3em] uppercase text-white/30">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={12} className="text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
