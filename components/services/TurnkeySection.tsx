"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight, Layers, CheckCircle2 } from "lucide-react";

const processSteps = [
  {
    num: "01",
    title: "Design Consultation",
    desc: "We understand your vision, budget, and timeline to create a tailored execution plan.",
    img: "https://picsum.photos/seed/pnk_turn_step1/600/400",
  },
  {
    num: "02",
    title: "Design & Engineering",
    desc: "Architectural drawings, structural engineering, and material specifications finalized.",
    img: "https://picsum.photos/seed/pnk_turn_step2/600/400",
  },
  {
    num: "03",
    title: "Execution & Delivery",
    desc: "In-house team executes with precision, keeping you informed at every milestone.",
    img: "https://picsum.photos/seed/pnk_turn_step3/600/400",
  },
];

export function TurnkeySection() {
  return (
    <section id="turnkey" className="py-24 lg:py-36 bg-limestone text-carbon relative overflow-hidden selection:bg-bronze selection:text-white scroll-mt-24">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#09131c04_1px,transparent_1px),linear-gradient(to_bottom,#09131c04_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Large decorative number */}
      <div className="absolute top-24 right-8 lg:right-24 text-[200px] lg:text-[280px] font-playfair font-black text-carbon/[0.03] leading-none select-none pointer-events-none">
        03
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">

        {/* Section Header — offset left with right-aligned description */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-playfair italic text-3xl text-bronze/40">03</span>
              <span className="w-12 h-[1px] bg-bronze" />
              <span className="text-bronze text-xs font-bold tracking-[0.4em] uppercase">Turnkey Projects</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-outfit font-light leading-[1.05] tracking-tighter">
              One contract. <br />
              <span className="font-playfair italic font-medium text-bronze">Complete delivery.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md"
          >
            <p className="text-slate text-base font-light leading-relaxed">
              A singular point of accountability. We seamlessly integrate architectural design, structural engineering, and interior execution into one streamlined delivery model.
            </p>
          </motion.div>
        </div>

        {/* Process Timeline — 3 steps with connecting line */}
        <div className="relative mb-16 lg:mb-20">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-[60px] left-0 right-0 h-[1px] bg-concrete" />

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative group"
              >
                {/* Step number circle */}
                <div className="relative z-10 w-[60px] h-[60px] rounded-full bg-white border-2 border-concrete flex items-center justify-center mb-6 group-hover:border-bronze group-hover:scale-110 transition-all duration-500 shadow-sm">
                  <span className="font-playfair italic text-xl text-bronze">{step.num}</span>
                </div>

                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden shadow-premium mb-6 group-hover:shadow-premium-lg transition-shadow duration-500">
                  <Image
                    src={step.img}
                    alt={step.title}
                    fill
                    className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-carbon/10 group-hover:bg-transparent transition-colors duration-700" />
                  {/* Step badge */}
                  <div className="absolute top-3 left-3 bg-carbon/80 backdrop-blur-sm px-2.5 py-1 border border-white/10">
                    <span className="text-bronze text-[9px] font-bold tracking-[0.2em] uppercase">{step.num}</span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-outfit font-medium text-carbon mb-3 group-hover:text-bronze transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-slate text-sm font-light leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom row: Deliverables + CTA side by side */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Deliverables */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-concrete">
              <div className="w-12 h-12 rounded-full bg-bronze/10 flex items-center justify-center">
                <Layers size={20} className="text-bronze" />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-bronze">Inclusions</div>
                <div className="text-sm font-medium text-carbon">What we deliver</div>
              </div>
            </div>

            <ul className="space-y-4">
              {[
                "Single-point accountability from design to delivery",
                "Architectural design & structural engineering",
                "Material procurement & quality assurance",
                "Interior design & premium fit-out",
                "Project management & timeline control",
                "Post-handover support & warranty",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 size={16} className="text-bronze shrink-0 mt-0.5" />
                  <span className="text-slate text-sm font-light leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bg-white border border-concrete shadow-premium-lg p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-bronze/10 flex items-center justify-center">
                  <Layers size={18} className="text-bronze" />
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-bronze">Delivery Model</div>
                  <div className="text-sm font-medium text-carbon">Design · Execution · Interiors</div>
                </div>
              </div>
              <h3 className="text-xl font-outfit font-medium text-carbon mb-4">Ready for a turnkey solution?</h3>
              <p className="text-slate/70 text-sm font-light leading-relaxed mb-8">
                One contract, one team, one point of accountability. We handle everything from design to handover.
              </p>
              <div className="space-y-4">
                <Button asChild className="rounded-full bg-carbon text-white hover:bg-bronze hover:text-white transition-all duration-500 px-8 py-6 h-auto group overflow-hidden relative w-full">
                  <Link href="/contact">
                    <span className="relative z-10 flex items-center justify-center gap-3 tracking-[0.15em] uppercase text-xs font-bold">
                      Start a Turnkey Project
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-bronze translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full border-carbon/10 text-carbon hover:bg-carbon/5 transition-colors duration-500 px-8 py-6 h-auto w-full">
                  <Link href="/process">
                    <span className="flex items-center justify-center gap-3 tracking-[0.15em] uppercase text-xs font-bold">
                      View Our Process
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
