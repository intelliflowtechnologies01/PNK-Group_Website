"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

const services = [
  {
    id: "residential",
    title: "Residential",
    subtitle: "Build a Home",
    desc: "Bespoke residential construction shaped around your site, vision and absolute quality expectations. Every detail meticulously crafted for living.",
    image: "https://picsum.photos/seed/pnk_res_elite/1200/1600",
    link: "/services#residential"
  },
  {
    id: "commercial",
    title: "Commercial",
    subtitle: "Develop a Space",
    desc: "Precision-engineered commercial developments designed for scale, functionality, and performance. Built for modern business needs.",
    image: "https://picsum.photos/seed/pnk_com_elite/1200/1600",
    link: "/services#commercial"
  },
  {
    id: "renovation",
    title: "Renovation",
    subtitle: "Upgrade & Restore",
    desc: "Careful, systematic upgrades that breathe new life into existing structures without compromising their original integrity.",
    image: "https://picsum.photos/seed/pnk_ren_elite/1200/1600",
    link: "/services#renovation"
  },
  {
    id: "specialised",
    title: "Specialised",
    subtitle: "Civil & Structural",
    desc: "Complex structural repairs, foundational work, and advanced civil engineering solutions executed with surgical precision.",
    image: "https://picsum.photos/seed/pnk_civ_elite/1200/1600",
    link: "/services#specialised"
  }
];

export function PlanningSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative bg-carbon text-white selection:bg-bronze selection:text-white">
      {/* Background ambient light */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-bronze/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24">
         <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-24 relative">
           
           {/* Left side - Content */}
           <div className="py-24 lg:py-40 flex flex-col justify-center relative z-10">
              {/* Header */}
              <div className="mb-20 lg:mb-32">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
                    <span className="w-12 h-[1px] bg-bronze" /> Expertise
                  </div>
                  <h2 className="text-5xl md:text-7xl font-outfit font-light leading-[1.1] tracking-tight mb-8">
                    What are you<br/>
                    <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">planning?</span>
                  </h2>
                  <p className="text-white/60 max-w-sm text-lg font-light leading-relaxed">
                    Select a pathway to see how we apply our disciplined approach to your specific requirements.
                  </p>
                </motion.div>
              </div>

              {/* Items List */}
              <div className="flex flex-col relative w-full">
                {services.map((service, i) => {
                  const isActive = activeIndex === i;
                  return (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="group border-t border-white/10 last:border-b py-8 lg:py-12 cursor-pointer relative"
                      onMouseEnter={() => setActiveIndex(i)}
                      onClick={() => setActiveIndex(i)}
                    >
                      {/* Animated Top Border for Active State */}
                      <motion.div 
                        className="absolute top-0 left-0 h-[1px] bg-bronze z-10"
                        initial={false}
                        animate={{ width: isActive ? '100%' : '0%' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      />
                      
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-6">
                           <span className={`font-playfair text-xl md:text-2xl transition-colors duration-700 ${isActive ? 'text-bronze' : 'text-white/20 group-hover:text-white/40'}`}>
                             0{i+1}
                           </span>
                           <h3 className={`text-4xl md:text-5xl lg:text-6xl font-outfit font-light tracking-tight transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? 'text-white translate-x-2 md:translate-x-6' : 'text-white/40 group-hover:text-white/70 group-hover:translate-x-2'}`}>
                             {service.title}
                           </h3>
                        </div>
                        <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0 ${isActive ? 'border-bronze bg-bronze text-white rotate-0 scale-100' : 'border-white/10 text-white/20 -rotate-45 scale-90 group-hover:border-white/40 group-hover:text-white/60'}`}>
                          <ArrowRight size={20} />
                        </div>
                      </div>

                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                             <div className="pl-14 md:pl-20 pt-6 pb-2">
                                <h4 className="text-white font-medium mb-3 text-lg tracking-wide">{service.subtitle}</h4>
                                <p className="text-white/60 font-light leading-relaxed max-w-md mb-8">
                                  {service.desc}
                                </p>
                                <Link href={service.link} className="inline-flex items-center gap-3 tracking-[0.2em] uppercase text-[10px] font-bold text-white group/link relative">
                                  <span>Explore Pathway</span>
                                  <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover/link:bg-white group-hover/link:text-carbon transition-all duration-500 ease-out">
                                    <ArrowRight size={14} className="group-hover/link:translate-x-0.5 transition-transform" />
                                  </span>
                                </Link>
                             </div>
                             
                             {/* Mobile Image */}
                             <div className="lg:hidden w-full h-[350px] relative mt-8 rounded-sm overflow-hidden">
                                <Image src={service.image} alt={service.title} fill className="object-cover" referrerPolicy="no-referrer" />
                                <div className="absolute inset-0 bg-carbon/10" />
                             </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )
                })}
              </div>
           </div>

           {/* Right side - Sticky Image Desktop */}
           <div className="hidden lg:block relative z-0">
              <div className="sticky top-0 h-screen flex flex-col justify-center items-center py-24">
                 <div className="relative w-full h-full max-h-[750px] rounded-sm overflow-hidden bg-carbon/50">
                    <AnimatePresence>
                       <motion.div
                         key={activeIndex}
                         initial={{ opacity: 0, scale: 1.05, filter: "blur(5px)" }}
                         animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                         exit={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
                         transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                         className="absolute inset-0"
                       >
                          <Image 
                            src={services[activeIndex].image} 
                            alt={services[activeIndex].title} 
                            fill 
                            className="object-cover" 
                            priority 
                            referrerPolicy="no-referrer" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 via-transparent to-transparent mix-blend-overlay" />
                          <div className="absolute inset-0 bg-black/10" />
                          
                          {/* Image Overlay Details */}
                          <div className="absolute bottom-10 right-10 text-right">
                             <div className="text-bronze text-[10px] font-bold tracking-[0.3em] uppercase mb-3">
                               Pathway 0{activeIndex + 1}
                             </div>
                             <div className="text-white/90 font-playfair italic text-3xl">
                               {services[activeIndex].title}
                             </div>
                          </div>
                       </motion.div>
                    </AnimatePresence>
                 </div>
              </div>
           </div>
           
         </div>
      </div>
    </section>
  )
}
