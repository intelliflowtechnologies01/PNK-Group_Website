"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Calculator, Home, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";

const packages = [
  { id: "basic", name: "Basic", price: 1800, desc: "Standard quality materials, functional finishes." },
  { id: "premium", name: "Premium", price: 2100, desc: "Branded materials, enhanced electricals & plumbing." },
  { id: "luxury", name: "Luxury", price: 2400, desc: "Premium fittings, teak wood doors, Italian marble." },
  { id: "royal", name: "Royal", price: 2800, desc: "Ultra-luxury, imported finishes, smart home tech." },
];

export function CostCalculator() {
  const [area, setArea] = useState<number>(2000);
  const [selectedPackage, setSelectedPackage] = useState(packages[1]);

  const estimatedCost = area * selectedPackage.price;
  
  // Format to Indian Rupees (Lakhs/Crores)
  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹ ${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) {
      return `₹ ${(amount / 100000).toFixed(2)} Lakhs`;
    }
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumSignificantDigits: 3 }).format(amount);
  };

  return (
    <section className="py-24 lg:py-40 bg-carbon text-white relative border-y border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
                <span className="w-12 h-[1px] bg-bronze" /> Project Economics
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-outfit font-light leading-[1.1] tracking-tighter mb-6">
                Live Estimate <br/>
                <span className="font-playfair italic font-medium text-bronze">Calculator.</span>
              </h2>
              <p className="text-white/60 text-lg font-light leading-relaxed mb-10">
                Transparent budgeting from day one. Adjust your built-up area and select a quality tier to instantly see your project&apos;s estimated financial scope.
              </p>
              
              <div className="hidden lg:flex items-center gap-6 p-6 border border-white/10 bg-white/5 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full border border-bronze/30 flex items-center justify-center text-bronze">
                  <Calculator size={20} />
                </div>
                <div>
                  <div className="text-sm font-bold uppercase tracking-widest text-white mb-1">Data-Driven Accuracy</div>
                  <div className="text-xs text-white/50 font-light">Based on current Hyderabad material rates.</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white text-carbon p-8 lg:p-12 shadow-2xl relative"
            >
              {/* Area Slider */}
              <div className="mb-12">
                <div className="flex justify-between items-end mb-6">
                  <label className="text-xs font-bold uppercase tracking-[0.2em] text-slate">Built-up Area</label>
                  <div className="text-3xl font-outfit font-light text-bronze">
                    {area.toLocaleString('en-IN')} <span className="text-lg text-slate">Sq.ft</span>
                  </div>
                </div>
                <input 
                  type="range" 
                  min="500" 
                  max="15000" 
                  step="100" 
                  value={area} 
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full h-1 bg-carbon/10 rounded-none appearance-none cursor-pointer accent-bronze"
                />
                <div className="flex justify-between text-[10px] text-slate mt-3 font-bold">
                  <span>500 Sq.ft</span>
                  <span>15,000+ Sq.ft</span>
                </div>
              </div>

              {/* Package Selector */}
              <div className="mb-12">
                <label className="block text-xs font-bold uppercase tracking-[0.2em] text-slate mb-6">Quality Tier</label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {packages.map((pkg) => (
                    <button
                      key={pkg.id}
                      onClick={() => setSelectedPackage(pkg)}
                      className={`text-left p-4 border transition-all duration-300 relative ${
                        selectedPackage.id === pkg.id 
                          ? 'border-bronze bg-bronze/5' 
                          : 'border-carbon/10 hover:border-bronze/30'
                      }`}
                    >
                      {selectedPackage.id === pkg.id && (
                        <div className="absolute top-0 right-0 w-4 h-4 bg-bronze flex items-center justify-center">
                          <CheckCircle2 size={10} className="text-white" />
                        </div>
                      )}
                      <div className={`font-outfit font-medium text-lg mb-1 ${selectedPackage.id === pkg.id ? 'text-bronze' : 'text-carbon'}`}>
                        {pkg.name}
                      </div>
                      <div className="text-xs text-slate font-light">
                        ₹{pkg.price.toLocaleString('en-IN')}/Sft
                      </div>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate/70 mt-4 h-8 italic">
                  {selectedPackage.desc}
                </p>
              </div>

              {/* Result Block */}
              <div className="bg-limestone p-8 border border-carbon/5 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate mb-2">Estimated Investment</div>
                  <div className="text-4xl lg:text-5xl font-outfit font-bold tracking-tighter text-carbon">
                    {formatCurrency(estimatedCost)}
                  </div>
                  <div className="text-xs text-slate mt-2">*Excluding land cost & approvals.</div>
                </div>
                
                <Button asChild className="rounded-none bg-carbon text-white hover:bg-bronze transition-colors px-8 py-6 h-auto text-xs tracking-widest uppercase font-bold group whitespace-nowrap w-full sm:w-auto">
                  <a href={`https://wa.me/919493678153?text=Hi,%20I%20used%20your%20Cost%20Calculator.%20My%20requirement%20is%20${area}%20Sq.ft%20with%20the%20${selectedPackage.name}%20tier.`}>
                    Discuss Exact Scope
                    <ArrowRight size={16} className="ml-3 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>

            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
