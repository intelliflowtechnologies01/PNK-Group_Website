"use client";

import { motion, useScroll, useTransform, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Button } from "./ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const steps = [
  {
    title: "Requirement & Site",
    subtitle: "Discovery",
    desc: "Initial understanding of the landscape, constraints, and your architectural vision. We evaluate the core purpose before sketching a single line.",
    img: "https://picsum.photos/seed/pnk_step1_elite/800/1000",
  },
  {
    title: "Scope & Estimate",
    subtitle: "Definition",
    desc: "Rigorous coordination of design, deliverables, and absolute clarity on cost structures. No ambiguous assumptions.",
    img: "https://picsum.photos/seed/pnk_step2_elite/800/1000",
  },
  {
    title: "Mobilisation",
    subtitle: "Activation",
    desc: "Formal agreements signed, project schedules locked, and site preparation initiated with precise logistics planning.",
    img: "https://picsum.photos/seed/pnk_step3_elite/800/1000",
  },
  {
    title: "Execution & Updates",
    subtitle: "Construction",
    desc: "Active construction with documented milestones, quality tollgates, and transparent communication channels.",
    img: "https://picsum.photos/seed/pnk_step4_elite/800/1000",
  },
  {
    title: "Review & Finishing",
    subtitle: "Refinement",
    desc: "Systematic quality checks, structural inspections, and premium material finishing to meet exacting standards.",
    img: "https://picsum.photos/seed/pnk_step5_elite/800/1000",
  },
  {
    title: "Handover",
    subtitle: "Delivery",
    desc: "Final walkthrough, documentation handover, and steadfast post-completion support for total peace of mind.",
    img: "https://picsum.photos/seed/pnk_step6_elite/800/1000",
  }
];

function TimelineStep({ step, index }: { step: typeof steps[0]; index: number }) {
  const isEven = index % 2 === 0;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div
      ref={ref}
      className={`relative flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-8 lg:gap-0`}
    >
      {/* Center Node — Desktop */}
      <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-5 h-5 rounded-full border-2 border-bronze bg-olive flex items-center justify-center"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-bronze" />
        </motion.div>
      </div>

      {/* Text Content */}
      <div className={`w-full lg:w-1/2 ${isEven ? "lg:pr-20 lg:text-right" : "lg:pl-20 lg:text-left"} relative z-10`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -30 : 30 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Phase indicator */}
          <div className={`flex items-center gap-4 mb-4 ${isEven ? "lg:justify-end" : "justify-start"}`}>
            {isEven && <span className="hidden lg:block w-8 h-[1px] bg-bronze/60" />}
            <span className="text-bronze text-[10px] font-bold tracking-[0.3em] uppercase">
              Phase 0{index + 1}
            </span>
            <span className="text-white/30 text-[10px] font-medium tracking-wider">
              / {step.subtitle}
            </span>
            {!isEven && <span className="hidden lg:block w-8 h-[1px] bg-bronze/60" />}
          </div>

          {/* Large background number */}
          <div className={`absolute text-[140px] lg:text-[160px] font-playfair font-black text-white/[0.02] leading-none select-none pointer-events-none -top-8 ${isEven ? "right-4 lg:right-20" : "left-4 lg:left-20"}`}>
            0{index + 1}
          </div>

          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-outfit font-medium text-white mb-5 leading-tight">
              {step.title}
            </h3>
            <p className="text-white/50 text-base md:text-lg leading-relaxed font-light max-w-lg">
              {step.desc}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Image Block */}
      <div className={`w-full lg:w-1/2 ${isEven ? "lg:pl-20" : "lg:pr-20"}`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative aspect-[4/3] overflow-hidden border border-white/10 shadow-2xl group">
            <Image
              src={step.img}
              alt={step.title}
              fill
              className="object-cover transition-transform duration-[2s] group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-carbon/30 group-hover:bg-carbon/10 transition-colors duration-700" />
            {/* Bottom accent bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-bronze scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
            {/* Phase badge */}
            <div className="absolute top-4 left-4 bg-carbon/80 backdrop-blur-sm px-3 py-1.5 border border-white/10">
              <span className="text-bronze text-[9px] font-bold tracking-[0.2em] uppercase">0{index + 1}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function ExecutionJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-40 bg-olive relative overflow-hidden text-white selection:bg-bronze selection:text-white border-y border-white/5"
    >
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-6 flex items-center justify-center gap-4">
              <span className="w-8 h-[1px] bg-bronze" /> Methodology <span className="w-8 h-[1px] bg-bronze" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-outfit font-light leading-[1.05] tracking-tighter mb-6">
              The PNK <br />
              <span className="font-playfair italic font-medium text-bronze">Execution Journey.</span>
            </h2>
            <p className="text-white/50 text-lg font-light leading-relaxed max-w-xl mx-auto">
              From initial requirement to final handover, our process is designed for absolute visibility and uncompromising control.
            </p>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Scroll-linked progress line — Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2">
            <div className="w-full h-full bg-white/5" />
            <motion.div
              className="absolute top-0 left-0 w-full bg-bronze/40 origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="flex flex-col gap-16 lg:gap-24">
            {steps.map((step, i) => (
              <TimelineStep key={i} step={step} index={i} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 lg:mt-28 text-center flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Button asChild className="rounded-full bg-transparent border border-white/20 text-white hover:bg-white hover:text-carbon transition-all duration-500 px-8 py-7 h-auto group overflow-hidden relative">
              <Link href="/process">
                <span className="relative z-10 flex items-center justify-center gap-3 tracking-[0.2em] uppercase text-[11px] font-bold">
                  View Operational Protocol
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
              </Link>
            </Button>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
