"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { company } from "@/content/company";

export function PhilosophyCTA() {
  return (
    <section className="relative py-24 lg:py-32 w-full overflow-hidden bg-carbon">
      {/* Premium background image */}
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="https://picsum.photos/seed/pnk_philosophy_cta/1920/1080"
          alt="PNK Constructions — Premium craftsmanship"
          fill
          className="object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-carbon/95 via-carbon/70 to-carbon/30" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-carbon/80 via-transparent to-carbon/40" />

      {/* Subtle grid texture */}
      <div className="absolute inset-0 z-10 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-[1px] bg-bronze" />
              <span className="text-bronze text-[11px] font-bold tracking-[0.4em] uppercase">
                Ready When You Are
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-outfit font-light leading-[1.05] tracking-tighter text-white mb-8">
              Let&apos;s build something <br />
              <span className="font-playfair italic font-medium text-bronze">worth standing behind.</span>
            </h2>

            {/* Subtext */}
            <p className="text-white/50 text-lg font-light leading-relaxed max-w-md mb-10">
              Book a no-obligation site consultation. We&apos;ll assess your plot, discuss your vision, and outline a clear path forward — no pressure, no jargon.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="rounded-full bg-white text-carbon hover:bg-bronze hover:text-white transition-all duration-500 px-8 py-7 h-auto group overflow-hidden relative w-full sm:w-auto">
                <Link href="/contact">
                  <span className="relative z-10 flex items-center justify-center gap-3 tracking-[0.15em] uppercase text-xs font-bold">
                    Book a Consultation
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-bronze translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                </Link>
              </Button>

              <Button asChild variant="outline" className="rounded-full border-white/10 text-white hover:bg-white/5 hover:text-white transition-colors duration-500 px-8 py-7 h-auto w-full sm:w-auto">
                <a href={`tel:${company.phoneRaw}`}>
                  <span className="flex items-center justify-center gap-3 tracking-[0.15em] uppercase text-xs font-bold">
                    <Phone size={16} />
                    {company.phone}
                  </span>
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Right: Decorative stats or trust indicators */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex flex-col gap-8"
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-lg">
              <div className="grid grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-playfair font-medium text-white mb-2">
                    {company.stats.yearsExperience}+
                  </div>
                  <div className="text-[10px] font-bold tracking-[0.2em] text-bronze uppercase">
                    Years
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-playfair font-medium text-white mb-2">
                    {company.stats.projectsDelivered}+
                  </div>
                  <div className="text-[10px] font-bold tracking-[0.2em] text-bronze uppercase">
                    Projects
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-playfair font-medium text-white mb-2">
                    {company.stats.publicRating}
                  </div>
                  <div className="text-[10px] font-bold tracking-[0.2em] text-bronze uppercase">
                    Rating
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-white/10 border-2 border-carbon flex items-center justify-center">
                    <span className="text-[10px] text-white/60 font-bold">&#9733;</span>
                  </div>
                ))}
              </div>
              <div className="text-sm text-white/50 font-light">
                <span className="text-white font-medium">{company.stats.publicRatingCount}+</span> verified public ratings
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom bronze hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-bronze/30 to-transparent z-20" />
    </section>
  );
}
