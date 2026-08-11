"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowRight, Home, Building2, Hammer, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const capabilities = [
  {
    id: "01",
    title: "Residential",
    subtitle: "Custom Homes & Villas",
    desc: "End-to-end execution of premium residential projects. We manage everything from foundation layout to finishing, ensuring precise architectural translation.",
    icon: Home,
    image: "https://picsum.photos/seed/pnk_res_elite_3/800/1000",
    tags: ["Villas", "Bungalows", "Estates"]
  },
  {
    id: "02",
    title: "Commercial",
    subtitle: "Workspaces & Retail",
    desc: "Robust construction methodologies for commercial environments. We focus on scalable structures, rapid deployment, and compliant engineering standards.",
    icon: Building2,
    image: "https://picsum.photos/seed/pnk_com_elite_3/800/1000",
    tags: ["Offices", "Retail", "Mixed-Use"]
  },
  {
    id: "03",
    title: "Turnkey",
    subtitle: "Design-to-Delivery",
    desc: "A singular point of accountability. We seamlessly integrate architectural design, structural engineering, and interior execution into one delivery model.",
    icon: Hammer,
    image: "https://picsum.photos/seed/pnk_turn_elite_3/800/1000",
    tags: ["Design", "Execution", "Interiors"]
  }
];

export function CoreCapabilities() {
  return (
    <section className="py-24 lg:py-40 bg-limestone text-carbon relative selection:bg-bronze selection:text-white border-b border-carbon/5 overflow-hidden">
      
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        
        {/* Header Area */}
        <div className="mb-16 lg:mb-24 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
             <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
               <span className="w-12 h-[1px] bg-bronze" /> Execution Scale
             </div>
             <h2 className="text-4xl md:text-5xl lg:text-[70px] font-outfit font-light tracking-tighter leading-[1]">
               Core <span className="font-playfair italic font-medium text-bronze">Capabilities.</span>
             </h2>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start lg:items-end text-left lg:text-right max-w-md"
          >
            <p className="text-slate font-light leading-relaxed mb-8">
               Delivering uncompromising quality across specialized domains. Our structured approach ensures precise translation from blueprint to reality.
            </p>
            <Button asChild variant="outline" className="rounded-full border-carbon/20 text-carbon hover:bg-carbon hover:text-white transition-colors duration-500 px-8 py-6 h-auto group">
                <Link href="/contact">
                  <span className="flex items-center justify-center gap-3 tracking-[0.1em] uppercase text-xs font-bold">
                    Inquire About Services
                  </span>
                </Link>
            </Button>
          </motion.div>
        </div>

        {/* Complex Single-Row Card Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-white border border-carbon/10 shadow-2xl"
        >
           {/* Corner Crosshairs */}
           <Plus size={16} className="absolute -top-2 -left-2 text-bronze/50 z-20" />
           <Plus size={16} className="absolute -top-2 -right-2 text-bronze/50 z-20" />
           <Plus size={16} className="absolute -bottom-2 -left-2 text-bronze/50 z-20" />
           <Plus size={16} className="absolute -bottom-2 -right-2 text-bronze/50 z-20" />

           <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-carbon/10 relative z-10">
              
              {capabilities.map((cap, i) => (
                 <Link href="/contact" key={cap.id} className="group flex flex-col relative overflow-hidden bg-white hover:bg-[#FDFDFD] transition-colors duration-500">
                    
                    {/* Hover Top Border Accent */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-bronze scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />

                    {/* Top Meta Header */}
                    <div className="flex justify-between items-center p-6 lg:p-8 border-b border-carbon/10">
                       <div className="flex items-center gap-3 text-carbon group-hover:text-bronze transition-colors duration-300">
                         <cap.icon size={16} />
                         <span className="text-[9px] uppercase tracking-[0.2em] font-bold">{cap.subtitle}</span>
                       </div>
                       <span className="font-playfair italic text-2xl text-carbon/20 group-hover:text-bronze transition-colors duration-500">
                         {cap.id}
                       </span>
                    </div>

                    {/* Image Framed Block */}
                    <div className="p-6 lg:p-8 pb-0">
                       <div className="relative aspect-[4/5] w-full overflow-hidden border border-carbon/10 bg-carbon/5">
                          <Image 
                            src={cap.image} 
                            alt={cap.title} 
                            fill 
                            className="object-cover scale-105 group-hover:scale-100 transition-transform duration-[2s] ease-out" 
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-carbon/5 group-hover:bg-transparent transition-colors duration-700" />
                          
                          {/* Inner Framed Corners (Blueprint aesthetic) */}
                          <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/50" />
                          <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/50" />
                          <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/50" />
                          <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/50" />
                       </div>
                    </div>

                    {/* Text & Content Block */}
                    <div className="p-6 lg:p-8 flex flex-col flex-grow">
                       <h3 className="text-3xl lg:text-4xl font-outfit font-medium text-carbon mb-4 group-hover:text-bronze transition-colors duration-500">
                         {cap.title}
                       </h3>
                       <p className="text-slate font-light text-sm leading-relaxed mb-8 flex-grow">
                         {cap.desc}
                       </p>
                       
                       {/* Tags */}
                       <div className="flex flex-wrap gap-2 mb-8">
                         {cap.tags.map(tag => (
                           <span key={tag} className="px-3 py-1 bg-limestone border border-carbon/5 text-[9px] uppercase tracking-widest text-slate font-medium">
                             {tag}
                           </span>
                         ))}
                       </div>

                       {/* Action Footer */}
                       <div className="flex items-center justify-between pt-6 border-t border-carbon/10">
                          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-carbon group-hover:text-bronze transition-colors">
                            Explore Details
                          </span>
                          <div className="w-8 h-8 rounded-full border border-carbon/10 flex items-center justify-center text-carbon group-hover:bg-bronze group-hover:border-bronze group-hover:text-white transition-all duration-300">
                             <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                          </div>
                       </div>
                    </div>

                 </Link>
              ))}

           </div>
        </motion.div>

      </div>
    </section>
  );
}
