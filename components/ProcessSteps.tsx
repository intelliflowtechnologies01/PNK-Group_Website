"use client";

import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const stages = [
  {
    num: "01",
    title: "Requirement Discovery",
    items: ["Project goals", "Site & location", "Area & usage constraints", "Timeline expectations", "Budget mapping"]
  },
  {
    num: "02",
    title: "Site Review & Feasibility",
    items: ["Topographical condition", "Access & constraints", "Existing structural assessment", "Approval dependencies"]
  },
  {
    num: "03",
    title: "Scope, Drawings & Estimate",
    items: ["Final deliverables", "Material specifications", "Scope exclusions", "Measurement basis", "Change-control methodology"]
  },
  {
    num: "04",
    title: "Planning & Mobilisation",
    items: ["Master schedule", "Stakeholder responsibilities", "Procurement planning", "Communication framework"]
  },
  {
    num: "05",
    title: "Execution & Visibility",
    items: ["Stage-wise construction", "Real-time site updates", "Issue escalation protocols", "Client decision checkpoints"]
  },
  {
    num: "06",
    title: "Quality Review",
    items: ["Milestone inspections", "Immediate rectification", "Finishes QA/QC", "Client walkthroughs"]
  },
  {
    num: "07",
    title: "Handover & Support",
    items: ["Completion checklists", "As-built documentation", "Pending snag closure", "Warranty support terms"]
  }
];

export function ProcessSteps() {
  return (
    <section className="py-24 lg:py-36 bg-limestone relative selection:bg-bronze selection:text-white border-y border-carbon/5">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="w-8 h-[1px] bg-bronze" />
              <span className="text-bronze text-xs font-bold tracking-[0.4em] uppercase">The Pipeline</span>
              <span className="w-8 h-[1px] bg-bronze" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-outfit font-light leading-[1.05] tracking-tighter">
              End-to-End <br />
              <span className="font-playfair italic font-medium text-bronze">Integration.</span>
            </h2>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-carbon/10 -translate-x-1/2" />

          <div className="space-y-12 lg:space-y-16">
            {stages.map((stage, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex flex-col lg:flex-row gap-8 lg:gap-16 items-center ${isEven ? "lg:flex-row-reverse" : ""}`}
                >
                  {/* Empty space for alternating layout */}
                  <div className="hidden lg:block w-1/2" />

                  {/* Center Node — Desktop */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-14 h-14 bg-white border-2 border-carbon/10 rounded-full items-center justify-center z-10 shadow-lg group-hover:border-bronze transition-colors duration-500">
                    <span className="font-playfair text-lg italic font-medium text-carbon">{stage.num}</span>
                  </div>

                  {/* Mobile Node */}
                  <div className="lg:hidden w-14 h-14 bg-white border-2 border-carbon/10 rounded-full flex items-center justify-center z-10 shadow-lg mb-4 self-start">
                    <span className="font-playfair text-lg italic font-medium text-carbon">{stage.num}</span>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full lg:w-1/2 ${isEven ? "lg:text-right lg:pr-16" : "lg:pl-16"}`}>
                    <div className="bg-white p-8 lg:p-10 border border-carbon/5 hover:border-bronze/20 hover:shadow-premium transition-all duration-500 group">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="font-playfair italic text-lg text-bronze/40">{stage.num}</span>
                        <span className="w-6 h-[1px] bg-bronze" />
                      </div>
                      <h3 className="text-2xl font-outfit font-medium text-carbon mb-5 group-hover:text-bronze transition-colors duration-300">
                        {stage.title}
                      </h3>
                      <ul className={`grid sm:grid-cols-2 gap-3 ${isEven ? "lg:flex lg:flex-col lg:items-end" : ""}`}>
                        {stage.items.map((item, j) => (
                          <li key={j} className={`flex items-start gap-3 ${isEven ? "lg:flex-row-reverse lg:text-right" : ""}`}>
                            <CheckCircle2 size={15} className="text-bronze shrink-0 mt-0.5" />
                            <span className="text-slate/80 text-sm font-light leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
