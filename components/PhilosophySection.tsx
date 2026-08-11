"use client";

import { motion } from "motion/react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const features = [
  {
    title: "Clear scope before execution.",
    desc: "No ambiguous estimates. We define the exact deliverables, specifications and exclusions before work begins. This ensures your vision is perfectly aligned with the execution plan.",
    number: "01"
  },
  {
    title: "Visible stages during construction.",
    desc: "Track progress through documented milestones, scheduled updates and clear communication. You are never left wondering about the status of your investment.",
    number: "02"
  },
  {
    title: "Quality checks before handover.",
    desc: "Systematic inspections for structural integrity, material accuracy and finishing quality. We deliver spaces that stand the test of time, without compromise.",
    number: "03"
  }
];

export function PhilosophySection() {
  return (
    <section className="relative py-32 bg-white overflow-hidden selection:bg-bronze selection:text-white">
      {/* Background abstract elements */}
      <div className="absolute top-0 right-0 w-[50vw] h-full bg-limestone/30 clip-path-diagonal pointer-events-none" style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }} />
      <div className="absolute top-1/4 left-0 w-64 h-[1px] bg-concrete/60" />
      
      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24">
          
          {/* Left Column - Sticky Heading */}
          <div className="relative">
            <div className="lg:sticky lg:top-32">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
                  <span className="w-12 h-[1px] bg-bronze" /> Our Philosophy
                </div>
                
                <h2 className="text-4xl sm:text-5xl lg:text-6xl text-carbon font-outfit font-light leading-[1.1] tracking-tight mb-8">
                  Your project should be <span className="font-bold">easy to understand</span> before it becomes <span className="text-bronze font-bold">expensive to change.</span>
                </h2>
                
                <p className="text-slate/80 text-lg leading-relaxed max-w-md mb-12">
                  We believe that clarity is the foundation of successful construction. By eliminating assumptions early, we prevent costly revisions later.
                </p>

                <Button asChild className="rounded-full bg-carbon text-white hover:bg-bronze transition-colors duration-500 px-8 py-6 h-auto group">
                  <Link href="/process">
                    <span className="flex items-center gap-3 tracking-[0.15em] uppercase text-xs font-bold">
                      Our Process
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Right Column - Scrolling Features */}
          <div className="flex flex-col gap-12 lg:gap-24 pt-8 lg:pt-32">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-8 md:pl-16 group"
              >
                {/* Vertical Line connecting items */}
                {i !== features.length - 1 && (
                  <div className="absolute left-[11px] top-12 bottom-[-48px] lg:bottom-[-96px] w-[1px] bg-concrete/40 group-hover:bg-bronze/30 transition-colors duration-500" />
                )}
                
                {/* Indicator Dot */}
                <div className="absolute left-0 top-2 w-[23px] h-[23px] rounded-full border-2 border-concrete bg-white group-hover:border-bronze transition-colors duration-500 flex items-center justify-center">
                   <div className="w-1.5 h-1.5 rounded-full bg-bronze scale-0 group-hover:scale-100 transition-transform duration-500 ease-out" />
                </div>

                <div className="absolute -left-4 -top-8 text-6xl md:text-8xl font-playfair font-black text-limestone/50 -z-10 group-hover:text-concrete/50 transition-colors duration-500 select-none">
                  {feature.number}
                </div>
                
                <h3 className="text-2xl md:text-3xl font-outfit font-semibold text-carbon mb-4 group-hover:text-bronze transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-slate text-base md:text-lg leading-relaxed max-w-lg">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
