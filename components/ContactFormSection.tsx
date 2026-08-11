"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";

export function ContactFormSection() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      setIsSubmitted(true);
    }
  };

  return (
    <section className="py-24 lg:py-40 bg-limestone text-carbon relative selection:bg-bronze selection:text-white border-y border-carbon/5">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Form Area */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white p-8 lg:p-12 xl:p-16 border border-carbon/5 shadow-2xl relative"
            >
              {/* Decorative Accent */}
              <div className="absolute top-0 left-0 w-2 h-full bg-bronze" />
              
              <h2 className="text-3xl lg:text-4xl font-outfit font-medium mb-2">Requirement Intake</h2>
              <p className="text-slate font-light mb-10">
                Please provide primary details to help us assign the right specialist to your brief.
              </p>

              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-carbon text-white p-10 flex flex-col items-center text-center mt-8"
                >
                  <div className="w-16 h-16 rounded-full border border-bronze flex items-center justify-center mb-6">
                    <span className="text-bronze text-2xl font-playfair italic">PNK</span>
                  </div>
                  <h3 className="text-2xl font-outfit mb-4">Brief Received.</h3>
                  <p className="text-white/60 font-light leading-relaxed mb-8">
                    Your initial requirement has been securely logged. Our project coordination team will review the details and contact you within 48 hours to outline the next operational steps.
                  </p>
                  <Button variant="outline" onClick={() => { setIsSubmitted(false); setStep(1); }} className="border-white/20 text-white hover:bg-white hover:text-carbon rounded-none">
                    Submit Another Requirement
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col min-h-[350px]">
                  {/* Step Indicators */}
                  <div className="flex gap-2 mb-8">
                    <div className={`h-1 flex-1 transition-colors duration-500 ${step >= 1 ? 'bg-bronze' : 'bg-carbon/10'}`} />
                    <div className={`h-1 flex-1 transition-colors duration-500 ${step >= 2 ? 'bg-bronze' : 'bg-carbon/10'}`} />
                  </div>

                  {step === 1 && (
                    <motion.div 
                      key="step1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-6 flex-grow"
                    >
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-widest text-carbon/60 mb-2">First Name</label>
                          <input required type="text" className="w-full p-4 border border-carbon/10 focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze bg-limestone transition-all" />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-widest text-carbon/60 mb-2">Last Name</label>
                          <input required type="text" className="w-full p-4 border border-carbon/10 focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze bg-limestone transition-all" />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-widest text-carbon/60 mb-2">Email Address</label>
                          <input required type="email" className="w-full p-4 border border-carbon/10 focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze bg-limestone transition-all" />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-widest text-carbon/60 mb-2">Phone Number</label>
                          <input required type="tel" className="w-full p-4 border border-carbon/10 focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze bg-limestone transition-all" />
                        </div>
                      </div>
                      
                      <div className="pt-6">
                        <Button type="submit" className="w-full flex items-center justify-center gap-3 bg-carbon text-white hover:bg-bronze transition-colors py-6 rounded-none text-xs tracking-widest uppercase font-bold group">
                          Proceed to Scope Details
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div 
                      key="step2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-6 flex-grow"
                    >
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-widest text-carbon/60 mb-2">Project Location (Hyderabad Area)</label>
                        <input required type="text" className="w-full p-4 border border-carbon/10 focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze bg-limestone transition-all" />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-widest text-carbon/60 mb-2">Approx. Area (sq ft)</label>
                          <input type="text" className="w-full p-4 border border-carbon/10 focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze bg-limestone transition-all" />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-widest text-carbon/60 mb-2">Expected Start</label>
                          <select className="w-full p-4 border border-carbon/10 focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze bg-limestone transition-all text-slate">
                            <option value="">Select timeline...</option>
                            <option value="Immediate">Immediate</option>
                            <option value="1-3 months">1-3 Months</option>
                            <option value="3-6 months">3-6 Months</option>
                            <option value="Planning">Just Planning</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-widest text-carbon/60 mb-2">Project Brief (Optional)</label>
                        <textarea rows={4} className="w-full p-4 border border-carbon/10 focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze bg-limestone transition-all resize-none" placeholder="Provide any specific requirements, material preferences, or site constraints..."></textarea>
                      </div>
                      
                      <div className="pt-6 flex gap-4">
                        <Button type="button" variant="outline" onClick={() => setStep(1)} className="w-1/3 border-carbon/20 text-carbon hover:bg-carbon hover:text-white rounded-none">
                          Back
                        </Button>
                        <Button type="submit" className="w-2/3 bg-bronze text-white hover:bg-carbon transition-colors rounded-none text-xs tracking-widest uppercase font-bold">
                          Submit Intake Form
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </form>
              )}
            </motion.div>
          </div>

          {/* Side Info */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* Direct Contact */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <h4 className="text-2xl font-outfit font-medium text-carbon mb-6 border-b border-carbon/10 pb-4">Direct Access</h4>
              <div className="space-y-4">
                <a href="tel:+919493678153" className="flex items-center gap-6 p-6 bg-white border border-carbon/5 hover:border-bronze/50 transition-colors group">
                  <div className="w-12 h-12 rounded-full border border-carbon/10 flex items-center justify-center shrink-0 group-hover:bg-carbon transition-colors">
                    <Phone size={18} className="text-carbon group-hover:text-bronze transition-colors" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate uppercase tracking-widest mb-1">Call Desk</span>
                    <span className="text-xl font-medium text-carbon">+91 94936 78153</span>
                  </div>
                </a>
                
                <a href="https://wa.me/919493678153" className="flex items-center gap-6 p-6 bg-white border border-carbon/5 hover:border-bronze/50 transition-colors group">
                  <div className="w-12 h-12 rounded-full border border-carbon/10 flex items-center justify-center shrink-0 group-hover:bg-carbon transition-colors">
                    <MessageCircle size={18} className="text-carbon group-hover:text-bronze transition-colors" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate uppercase tracking-widest mb-1">WhatsApp</span>
                    <span className="text-xl font-medium text-carbon">+91 94936 78153</span>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Protocol */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-carbon text-white p-10 border border-carbon/5"
            >
              <h4 className="text-2xl font-outfit mb-8 border-b border-white/10 pb-4">Intake Protocol</h4>
              <ol className="space-y-6 text-sm text-white/80 font-light">
                <li className="flex gap-4">
                  <span className="text-bronze font-playfair italic text-xl">01</span> 
                  <span className="mt-1">PNK reviews your submitted brief within 48 hours.</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-bronze font-playfair italic text-xl">02</span> 
                  <span className="mt-1">A short scoping dialogue is initiated to confirm feasibility.</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-bronze font-playfair italic text-xl">03</span> 
                  <span className="mt-1">If aligned, a site review or detailed requirement session is scheduled.</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-bronze font-playfair italic text-xl">04</span> 
                  <span className="mt-1">Scope, formal estimate, and operational milestones follow.</span>
                </li>
              </ol>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
