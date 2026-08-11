"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";

const images = [
  { src: "https://picsum.photos/seed/pnk_com_wide_1/800/500", alt: "Modern office building" },
  { src: "https://picsum.photos/seed/pnk_com_wide_2/800/500", alt: "Retail space interior" },
  { src: "https://picsum.photos/seed/pnk_com_wide_3/800/500", alt: "Commercial construction" },
];

export function CommercialSection() {
  return (
    <section id="commercial" className="py-24 lg:py-36 bg-carbon text-white relative overflow-hidden selection:bg-bronze selection:text-white scroll-mt-24">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Large decorative number */}
      <div className="absolute top-24 left-8 lg:left-24 text-[200px] lg:text-[280px] font-playfair font-black text-white/[0.02] leading-none select-none pointer-events-none">
        02
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">

        {/* Section Header — centered */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="w-8 h-[1px] bg-bronze" />
              <span className="text-bronze text-xs font-bold tracking-[0.4em] uppercase">Commercial Construction</span>
              <span className="w-8 h-[1px] bg-bronze" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-outfit font-light leading-[1.05] tracking-tighter mb-6 text-white">
              Spaces engineered <br />
              <span className="font-playfair italic font-medium text-bronze">for business.</span>
            </h2>
            <p className="text-white/50 text-lg font-light leading-relaxed max-w-xl mx-auto">
              Precision-engineered commercial developments designed for scale, functionality, and performance.
            </p>
          </motion.div>
        </div>

        {/* Horizontal Image Strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 lg:mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`relative overflow-hidden shadow-premium-lg group ${
                  i === 1 ? "md:mt-8" : ""
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-carbon/30 group-hover:bg-carbon/10 transition-colors duration-700" />
                  {/* Overlay info */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-carbon/80 to-transparent">
                    <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-bronze mb-1">
                      {["Corporate Offices", "Retail & Showrooms", "Industrial Sheds"][i]}
                    </div>
                    <div className="text-white text-sm font-light">Premium commercial execution</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Content + CTA — two columns */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left: Deliverables */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/10">
              <div className="w-12 h-12 rounded-full border border-bronze/30 flex items-center justify-center">
                <Building2 size={20} className="text-bronze" />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-bronze">Capabilities</div>
                <div className="text-sm font-medium text-white">What we deliver</div>
              </div>
            </div>

            <ul className="space-y-4">
              {[
                "Office buildings & corporate spaces",
                "Retail & showroom construction",
                "Mixed-use development",
                "Warehouse & industrial sheds",
                "Compliance with commercial codes",
                "Scalable structural engineering",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 size={16} className="text-bronze shrink-0 mt-0.5" />
                  <span className="text-white/60 text-sm font-light leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right: CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 shadow-premium-lg p-8 lg:p-10">
              <h3 className="text-xl font-outfit font-medium text-white mb-4">Start your commercial project</h3>
              <p className="text-white/40 text-sm font-light leading-relaxed mb-8">
                Book a consultation to discuss your commercial construction requirements. We provide detailed feasibility analysis and transparent cost structures.
              </p>
              <div className="space-y-4">
                <Button asChild className="rounded-full bg-white text-carbon hover:bg-bronze hover:text-white transition-all duration-500 px-8 py-6 h-auto group overflow-hidden relative w-full">
                  <Link href="/contact">
                    <span className="relative z-10 flex items-center justify-center gap-3 tracking-[0.15em] uppercase text-xs font-bold">
                      Discuss Your Project
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-bronze translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full border-white/10 text-white hover:bg-white/5 transition-colors duration-500 px-8 py-6 h-auto w-full">
                  <Link href="/projects">
                    <span className="flex items-center justify-center gap-3 tracking-[0.15em] uppercase text-xs font-bold">
                      View Commercial Work
                    </span>
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
