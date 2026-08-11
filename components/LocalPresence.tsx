"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Button } from "./ui/button";
import { MapPin, Building2, Phone, Map } from "lucide-react";

export function LocalPresence() {
  return (
    <section className="py-24 lg:py-40 bg-white text-carbon relative overflow-hidden selection:bg-bronze selection:text-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Left Text */}
          <div className="w-full lg:w-1/2">
             <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
             >
                <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
                  <span className="w-12 h-[1px] bg-bronze" /> Local Presence
                </div>
                <h2 className="text-5xl md:text-6xl lg:text-[70px] font-outfit font-light leading-[1] tracking-tighter mb-12">
                   Rooted in <br/>
                   <span className="font-playfair italic font-medium text-bronze">Hyderabad.</span>
                </h2>
                
                <div className="flex flex-col gap-8 mb-12">
                   <div className="flex items-start gap-6 group">
                     <div className="w-12 h-12 rounded-full border border-carbon/10 flex items-center justify-center shrink-0 group-hover:border-bronze group-hover:bg-bronze/5 transition-colors duration-500">
                        <MapPin size={20} className="text-carbon group-hover:text-bronze transition-colors" />
                     </div>
                     <div>
                       <h4 className="font-outfit font-medium text-carbon text-xl mb-2">Headquarters</h4>
                       <p className="text-slate font-light leading-relaxed">Plot No. 108, Venkateswara Nagar Colony,<br/>Meerpet, H B Colony, Moula Ali,<br/>Secunderabad, Hyderabad - 500040</p>
                     </div>
                   </div>
                   
                   <div className="w-full h-[1px] bg-carbon/5" />
                   
                   <div className="flex items-start gap-6 group">
                     <div className="w-12 h-12 rounded-full border border-carbon/10 flex items-center justify-center shrink-0 group-hover:border-bronze group-hover:bg-bronze/5 transition-colors duration-500">
                        <Building2 size={20} className="text-carbon group-hover:text-bronze transition-colors" />
                     </div>
                     <div>
                       <h4 className="font-outfit font-medium text-carbon text-xl mb-2">Service Areas</h4>
                       <p className="text-slate font-light leading-relaxed">Tarnaka, Secunderabad, Moula Ali, ECIL,<br/>Cherlapally, Alwal, Kukatpally, Gandipet,<br/>Puppalaguda, Qutubullapur, and Begumpet.</p>
                     </div>
                   </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                   <Button asChild className="rounded-full bg-carbon text-white hover:bg-bronze transition-colors duration-500 px-8 py-6 h-auto">
                     <a href="tel:+919493678153" className="flex items-center justify-center gap-3 tracking-[0.1em] uppercase text-xs font-bold">
                       <Phone size={16} /> Call PNK
                     </a>
                   </Button>
                   <Button asChild variant="outline" className="rounded-full border-carbon/20 text-carbon hover:bg-carbon hover:text-white transition-colors duration-500 px-8 py-6 h-auto">
                     <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 tracking-[0.1em] uppercase text-xs font-bold">
                       <Map size={16} /> Directions
                     </a>
                   </Button>
                </div>
             </motion.div>
          </div>
          
          {/* Right Image */}
          <div className="w-full lg:w-1/2 relative">
             <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="relative aspect-[4/5] bg-carbon/5 border border-carbon/10 shadow-2xl p-4 lg:p-6"
             >
                <div className="relative w-full h-full overflow-hidden">
                  <Image 
                    src="https://picsum.photos/seed/pnk_office_elite/1000/1200" 
                    alt="PNK Hyderabad Office" 
                    fill 
                    className="object-cover transition-transform duration-[2s] hover:scale-105 grayscale hover:grayscale-0" 
                    referrerPolicy="no-referrer" 
                  />
                  {/* Geographic grid lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:2rem_2rem] mix-blend-overlay pointer-events-none" />
                </div>
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
