"use client";

import { motion } from "motion/react";

const metrics = [
  { value: "50+", label: "Projects Delivered", desc: "Across residential and commercial sectors in Hyderabad." },
  { value: "1M+", label: "Sq.Ft Constructed", desc: "Total built-up area executed with rigorous quality control." },
  { value: "100%", label: "In-House Execution", desc: "No third-party outsourcing for core structural engineering." },
];

export function ProjectMetrics() {
  return (
    <section className="py-20 lg:py-28 bg-carbon text-white relative border-b border-white/5 selection:bg-bronze selection:text-white overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative group text-center md:text-left"
            >
              {/* Top accent line */}
              <div className="w-full h-[2px] bg-white/5 mb-8 group-hover:bg-bronze/40 transition-colors duration-500" />

              <div className="text-4xl md:text-5xl lg:text-6xl font-playfair font-medium text-white mb-3 group-hover:text-bronze transition-colors duration-500 leading-none">
                {metric.value}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-bronze mb-4">
                {metric.label}
              </div>
              <p className="text-sm font-light text-white/40 leading-relaxed max-w-xs mx-auto md:mx-0">
                {metric.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
