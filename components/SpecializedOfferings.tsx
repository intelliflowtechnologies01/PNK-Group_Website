"use client";

import { motion } from "motion/react";
import { ShieldCheck, Cpu, HardHat, PenTool } from "lucide-react";

const offerings = [
  {
    title: "Structural Audits & Reinforcement",
    desc: "Rigorous assessment of existing structures, implementing necessary retrofits and reinforcement strategies to ensure absolute safety and compliance.",
    icon: ShieldCheck
  },
  {
    title: "Smart Infrastructure Integration",
    desc: "Embedding advanced automation, IoT frameworks, and energy-efficient systems seamlessly into the structural blueprint from day one.",
    icon: Cpu
  },
  {
    title: "Project Management Consultancy",
    desc: "Independent oversight of third-party contractors, ensuring adherence to quality standards, budgetary constraints, and project timelines.",
    icon: HardHat
  },
  {
    title: "Interior Execution",
    desc: "Translating complex interior design concepts into flawless reality with specialized carpentry, MEP coordination, and premium material finishes.",
    icon: PenTool
  }
];

export function SpecializedOfferings() {
  return (
    <section className="py-24 lg:py-36 bg-white text-carbon relative border-y border-carbon/5 selection:bg-bronze selection:text-white overflow-hidden">
       {/* Background Decor */}
       <div className="absolute right-0 top-0 w-1/3 h-full bg-concrete/30 -skew-x-6 origin-top-right -z-10" />

       <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
             
             <div className="w-full lg:w-1/3">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="sticky top-32"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-playfair italic text-3xl text-bronze/40">04</span>
                    <span className="w-12 h-[1px] bg-bronze" />
                    <span className="text-bronze text-xs font-bold tracking-[0.4em] uppercase">Specialized</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-light leading-[1.05] tracking-tighter mb-6">
                    Technical <br/>
                    <span className="font-playfair italic font-medium text-bronze">Offerings.</span>
                  </h2>
                  <p className="text-slate font-light leading-relaxed max-w-sm">
                    Beyond standard construction, we provide highly technical solutions for complex structural challenges, ensuring performance and longevity.
                  </p>
                </motion.div>
             </div>

             <div className="w-full lg:w-2/3">
                <div className="grid sm:grid-cols-2 gap-6">
                   {offerings.map((offering, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
                        className="group bg-limestone border border-carbon/5 p-8 hover:shadow-premium hover:border-bronze/20 transition-all duration-500 relative overflow-hidden"
                      >
                         {/* Hover Accent Line */}
                         <div className="absolute top-0 left-0 w-full h-[2px] bg-bronze scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                         
                         <div className="w-12 h-12 bg-carbon/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-bronze group-hover:text-white transition-colors duration-500 text-carbon">
                           <offering.icon size={20} />
                         </div>
                         
                         <h4 className="font-outfit font-medium text-xl text-carbon mb-3 group-hover:text-bronze transition-colors duration-300">
                           {offering.title}
                         </h4>
                         
                         <p className="text-slate text-sm font-light leading-relaxed">
                           {offering.desc}
                         </p>
                      </motion.div>
                   ))}
                </div>
             </div>

          </div>
       </div>
    </section>
  );
}
