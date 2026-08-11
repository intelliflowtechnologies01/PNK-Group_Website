"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRight, MapPin, Ruler, Building } from "lucide-react";

export function CallToAction() {
  return (
    <section className="py-24 lg:py-40 bg-carbon text-white relative overflow-hidden selection:bg-bronze selection:text-white border-t border-white/5">
        {/* Architectural Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        {/* Abstract Background Typography */}
        <div className="absolute bottom-0 right-0 translate-y-1/4 translate-x-1/4 text-[250px] font-playfair font-black text-white/[0.02] leading-none select-none pointer-events-none">
          PNK.
        </div>

        <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
           <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              
              {/* Left Text Block */}
              <div className="w-full lg:w-1/2 relative z-20">
                 <motion.div
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                 >
                    <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
                      <span className="w-12 h-[1px] bg-bronze" /> Project Initiation
                    </div>
                    
                    <h2 className="text-5xl md:text-6xl lg:text-[75px] font-outfit font-light mb-8 leading-[1.05] tracking-tighter">
                      Begin with the <br/>
                      <span className="font-playfair italic font-medium text-bronze">right questions.</span>
                    </h2>
                    
                    <p className="text-lg text-white/50 font-light max-w-md mb-12 leading-relaxed">
                      Share the location, project type, and approximate area. We will evaluate your requirement and guide the next steps with absolute clarity.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button asChild className="rounded-full bg-white text-carbon hover:bg-bronze hover:text-white transition-colors duration-500 px-8 py-7 h-auto group w-full sm:w-auto">
                          <Link href="/contact">
                            <span className="flex items-center justify-center gap-3 tracking-[0.15em] uppercase text-xs font-bold">
                              Initiate Project
                              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                          </Link>
                        </Button>
                        <Button asChild variant="outline" className="rounded-full border-white/10 text-white hover:bg-white/5 hover:text-white transition-colors duration-500 px-8 py-7 h-auto w-full sm:w-auto">
                          <Link href="/contact">
                            <span className="flex items-center justify-center gap-3 tracking-[0.1em] uppercase text-xs font-bold">
                              General Inquiry
                            </span>
                          </Link>
                        </Button>
                    </div>
                 </motion.div>
              </div>

              {/* Right Structured Data Block */}
              <div className="w-full lg:w-1/2 relative">
                 <motion.div 
                   initial={{ opacity: 0, x: 30 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                   className="relative bg-carbon border border-white/5 p-10 md:p-14 shadow-2xl overflow-hidden"
                 >
                    {/* Inner Subtle Glow */}
                    <div className="absolute -top-40 -right-40 w-[400px] h-[400px] bg-bronze/10 blur-[100px] rounded-full pointer-events-none" />
                    
                    <h3 className="text-white font-outfit font-medium text-xl md:text-2xl mb-10 border-b border-white/10 pb-6 relative z-10">
                       Required Parameters
                    </h3>

                    <div className="flex flex-col gap-8 relative z-10">
                       {/* Parameter 1 */}
                       <div className="flex items-start gap-6 group">
                         <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-bronze group-hover:bg-bronze/10 transition-colors duration-500">
                           <MapPin size={18} className="text-white/40 group-hover:text-bronze transition-colors" />
                         </div>
                         <div>
                            <div className="text-[10px] font-bold tracking-[0.2em] text-bronze uppercase mb-2">01 / Location</div>
                            <h4 className="font-outfit text-white text-lg mb-1">Site Coordinates</h4>
                            <p className="text-white/40 text-sm font-light leading-relaxed">Where is the plot or property located within Hyderabad?</p>
                         </div>
                       </div>
                       
                       {/* Parameter 2 */}
                       <div className="flex items-start gap-6 group">
                         <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-bronze group-hover:bg-bronze/10 transition-colors duration-500">
                           <Building size={18} className="text-white/40 group-hover:text-bronze transition-colors" />
                         </div>
                         <div>
                            <div className="text-[10px] font-bold tracking-[0.2em] text-bronze uppercase mb-2">02 / Classification</div>
                            <h4 className="font-outfit text-white text-lg mb-1">Project Type</h4>
                            <p className="text-white/40 text-sm font-light leading-relaxed">Residential, commercial, renovation, or specialized structural work?</p>
                         </div>
                       </div>

                       {/* Parameter 3 */}
                       <div className="flex items-start gap-6 group">
                         <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-bronze group-hover:bg-bronze/10 transition-colors duration-500">
                           <Ruler size={18} className="text-white/40 group-hover:text-bronze transition-colors" />
                         </div>
                         <div>
                            <div className="text-[10px] font-bold tracking-[0.2em] text-bronze uppercase mb-2">03 / Scale</div>
                            <h4 className="font-outfit text-white text-lg mb-1">Approximate Area</h4>
                            <p className="text-white/40 text-sm font-light leading-relaxed">Estimated built-up area to determine initial feasibility and timeline.</p>
                         </div>
                       </div>
                    </div>
                 </motion.div>
                 
                 {/* Offset Decorative Box */}
                 <motion.div 
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   viewport={{ once: true }}
                   transition={{ duration: 1, delay: 0.6 }}
                   className="absolute -bottom-6 -left-6 lg:-left-12 w-24 h-24 border border-bronze/20 z-0 hidden md:block"
                 />
              </div>

           </div>
        </div>
    </section>
  );
}
