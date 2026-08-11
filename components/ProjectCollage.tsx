"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
  {
    id: 1,
    title: "The Jubilee Hills Residence",
    category: "Residential",
    location: "Jubilee Hills, HYD",
    size: "12,000 sq ft",
    image: "https://picsum.photos/seed/pnk_proj1_elite/1200/1600",
    year: "2023",
    desc: "A brutalist approach to modern residential living, emphasizing raw concrete and expansive glass facades."
  },
  {
    id: 2,
    title: "Aura Commercial Plaza",
    category: "Commercial",
    location: "HITEC City, HYD",
    size: "45,000 sq ft",
    image: "https://picsum.photos/seed/pnk_proj2_elite/1600/1000",
    year: "2022",
    desc: "A Grade-A commercial workspace designed for maximum natural light and structural efficiency."
  },
  {
    id: 3,
    title: "Banjara Pavilion",
    category: "Renovation",
    location: "Banjara Hills, HYD",
    size: "8,500 sq ft",
    image: "https://picsum.photos/seed/pnk_proj3_elite/1000/1200",
    year: "2024",
    desc: "Complete structural retrofit and modernization of a heritage property into an elite pavilion."
  }
];

export function ProjectCollage() {
  return (
    <section className="relative bg-limestone text-carbon selection:bg-bronze selection:text-white">
      
      {/* Architectural Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start relative">
          
          {/* Left Column - Sticky Text */}
          <div className="w-full lg:w-[40%] lg:sticky lg:top-32 pt-24 lg:pt-40 lg:pb-40 z-20">
             <motion.div 
               initial={{ opacity: 0, y: 30 }} 
               whileInView={{ opacity: 1, y: 0 }} 
               viewport={{ once: true }}
               transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
             >
                <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
                  <span className="w-12 h-[1px] bg-bronze" /> Featured Work
                </div>
                <h2 className="text-5xl md:text-7xl lg:text-[80px] font-outfit font-light leading-[0.9] tracking-tighter mb-8">
                  Selected <br/>
                  <span className="font-playfair italic font-medium text-bronze">Portfolio.</span>
                </h2>
                <p className="text-slate text-lg font-light max-w-sm mb-12 leading-relaxed">
                  A curated selection of our most structurally complex and visually commanding projects across Hyderabad. We build spaces that define their landscape.
                </p>
                <Button asChild className="rounded-full bg-carbon text-white hover:bg-bronze transition-colors duration-500 px-8 py-7 h-auto group w-full sm:w-auto">
                  <Link href="/projects">
                    <span className="flex items-center justify-center gap-3 tracking-[0.15em] uppercase text-xs font-bold">
                      View Project Index
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </Button>
             </motion.div>
             
             {/* Abstract Decor in Left Column */}
             <div className="hidden lg:block absolute bottom-10 left-0 w-full opacity-[0.03] text-[120px] font-playfair font-black leading-none pointer-events-none select-none overflow-hidden">
               PNK.
             </div>
          </div>

          {/* Right Column - Scrolling Premium Visuals */}
          <div className="w-full lg:w-[60%] flex flex-col gap-24 lg:gap-40 pt-10 lg:pt-40 pb-24 lg:pb-40 relative z-10">
             
             {/* Project 01 */}
             <motion.div 
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="relative group"
             >
                <Link href="/projects" className="block relative">
                   {/* Large Image Offset Right */}
                   <div className="relative w-[90%] md:w-[85%] ml-auto aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-carbon/5">
                      <Image 
                        src={projects[0].image}
                        alt={projects[0].title}
                        fill
                        className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-carbon/10 group-hover:bg-transparent transition-colors duration-700" />
                   </div>
                   
                   {/* Overlapping Content Box Left */}
                   <div className="absolute bottom-10 left-0 w-[85%] md:w-[70%] bg-white p-8 md:p-10 shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-carbon/5 group-hover:border-bronze/50 transition-colors duration-500">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-carbon font-playfair text-xl italic">01</span>
                        <span className="w-8 h-[1px] bg-bronze" />
                        <span className="text-bronze text-[10px] font-bold tracking-[0.2em] uppercase">{projects[0].category}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl lg:text-4xl font-outfit font-medium text-carbon mb-4 group-hover:text-bronze transition-colors duration-300 leading-tight">
                        {projects[0].title}
                      </h3>
                      <p className="text-slate font-light text-sm md:text-base leading-relaxed mb-6 hidden sm:block">
                        {projects[0].desc}
                      </p>
                      <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-carbon group-hover:text-bronze transition-colors">
                         Explore Project <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                   </div>
                </Link>
             </motion.div>

             {/* Project 02 */}
             <motion.div 
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="relative group"
             >
                <Link href="/projects" className="block relative">
                   {/* Wide Image */}
                   <div className="relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-carbon/5 shadow-xl">
                      <Image 
                        src={projects[1].image}
                        alt={projects[1].title}
                        fill
                        className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-carbon/20 group-hover:bg-carbon/10 transition-colors duration-700" />
                   </div>
                   
                   {/* Floating Tag Top Right */}
                   <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 flex items-center gap-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-bronze" />
                     <span className="text-carbon text-[10px] font-bold tracking-[0.2em] uppercase">02 / {projects[1].category}</span>
                   </div>

                   {/* Dark Overlapping Content Right Aligned under image */}
                   <div className="relative -mt-16 mr-6 md:mr-10 w-[90%] md:w-[75%] ml-auto bg-carbon text-white p-8 md:p-10 shadow-2xl group-hover:-translate-y-2 transition-transform duration-500 ease-out z-20">
                      <div className="flex justify-between items-start mb-6">
                        <h3 className="text-2xl md:text-3xl lg:text-4xl font-outfit font-medium group-hover:text-bronze transition-colors duration-300 leading-tight">
                          {projects[1].title}
                        </h3>
                        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center shrink-0 group-hover:bg-bronze group-hover:border-bronze">
                           <ArrowRight size={16} className="-rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                         <div>
                            <div className="text-[10px] font-bold tracking-widest text-white/40 uppercase mb-1">Scale</div>
                            <div className="text-sm font-medium">{projects[1].size}</div>
                         </div>
                         <div>
                            <div className="text-[10px] font-bold tracking-widest text-white/40 uppercase mb-1">Year</div>
                            <div className="text-sm font-medium">{projects[1].year}</div>
                         </div>
                      </div>
                   </div>
                </Link>
             </motion.div>

             {/* Project 03 */}
             <motion.div 
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="relative group"
             >
                <Link href="/projects" className="block relative">
                   {/* Portrait Image Centered/Left */}
                   <div className="relative w-[85%] md:w-[70%] aspect-[4/5] overflow-hidden bg-carbon/5 border-8 border-white shadow-lg">
                      <Image 
                        src={projects[2].image}
                        alt={projects[2].title}
                        fill
                        className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-carbon/10 group-hover:bg-transparent transition-colors duration-700" />
                   </div>
                   
                   {/* Overlapping Content Bottom Right */}
                   <div className="absolute bottom-16 right-0 w-[80%] md:w-[65%] bg-concrete p-8 md:p-10 shadow-[0_20px_40px_rgba(0,0,0,0.08)] backdrop-blur-md group-hover:bg-white transition-colors duration-500 border border-concrete group-hover:border-bronze/30">
                      <div className="text-bronze text-[10px] font-bold tracking-[0.3em] uppercase mb-4 flex items-center justify-between">
                         <span className="flex items-center gap-2"><span className="w-4 h-[1px] bg-bronze"/> 03 / {projects[2].category}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl lg:text-4xl font-outfit font-medium text-carbon mb-4 group-hover:text-bronze transition-colors duration-300 leading-tight">
                        {projects[2].title}
                      </h3>
                      <p className="text-slate font-light text-sm md:text-base leading-relaxed mb-6 hidden sm:block">
                        {projects[2].desc}
                      </p>
                      <div className="flex items-center gap-3 text-xs font-bold tracking-widest uppercase text-carbon group-hover:text-bronze transition-colors">
                         <span className="w-8 h-8 rounded-full border border-carbon/20 flex items-center justify-center group-hover:border-bronze">
                           <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                         </span>
                         Discover
                      </div>
                   </div>
                </Link>
             </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
