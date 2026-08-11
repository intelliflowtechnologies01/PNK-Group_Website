"use client";

import { motion } from "motion/react";
import { Star, ShieldCheck, Trophy, CheckCircle2 } from "lucide-react";
import { company } from "@/content/company";

const materials = [
  "UltraTech",
  "Ramco",
  "Nagarjuna",
  "JSW",
  "Birla A1",
  "ACC",
];

export function CredibilityBanner() {
  const stats = [
    {
      icon: <Trophy size={24} className="text-bronze" />,
      value: company.stats.yearsExperience,
      label: "Years of Legacy",
      description: "Since 2006, delivering uncompromised quality."
    },
    {
      icon: <Star size={24} className="text-bronze fill-bronze" />,
      value: company.stats.publicRating,
      label: "Public Rating",
      description: `${company.stats.publicRatingCount} verified public ratings.`
    },
    {
      icon: <CheckCircle2 size={24} className="text-bronze" />,
      value: company.stats.projectsDelivered,
      label: "Projects Completed",
      description: "Across residential, commercial & industrial."
    },
    {
      icon: <ShieldCheck size={24} className="text-bronze" />,
      value: company.stats.inHouseExecution,
      label: "Scope Clarity",
      description: "Transparent pricing. No hidden costs."
    }
  ];

  return (
    <section className="bg-limestone text-carbon relative overflow-hidden border-t border-carbon/5">
      {/* Materials Trusted By — Premium Marquee */}
      <div className="border-b border-carbon/5 bg-white/40 py-8 md:py-10 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-8 h-[1px] bg-bronze" />
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate whitespace-nowrap">
                Materials Trusted By
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-x-10 md:gap-x-14 gap-y-4">
              {materials.map((mat, i) => (
                <motion.div
                  key={mat}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="font-outfit font-bold text-lg md:text-xl tracking-tight text-carbon/40 hover:text-carbon transition-colors duration-300 cursor-default"
                >
                  {mat}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-20 md:py-28 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(179,141,92,0.08),transparent_70%)] pointer-events-none" />
        
        <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-16 md:mb-20"
          >
            <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-6 flex items-center justify-center gap-4">
              <span className="w-8 h-[1px] bg-bronze" />
              The Official PNK Presence
              <span className="w-8 h-[1px] bg-bronze" />
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-outfit font-light tracking-tighter max-w-3xl mx-auto leading-[1.1]">
              Nearly two decades of <span className="font-playfair italic font-medium text-bronze">authoritative construction</span> in Hyderabad.
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative w-16 h-16 rounded-full bg-white border border-carbon/10 flex items-center justify-center mb-6 group-hover:bg-bronze/10 group-hover:border-bronze/40 transition-all duration-500 shadow-sm group-hover:shadow-md group-hover:shadow-bronze/10">
                  {stat.icon}
                  <div className="absolute inset-0 rounded-full border border-bronze/0 group-hover:border-bronze/20 scale-110 group-hover:scale-125 transition-all duration-500" />
                </div>
                <div className="text-4xl md:text-5xl font-outfit font-bold text-carbon mb-2 tracking-tighter">
                  {stat.value}
                </div>
                <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-bronze mb-3">
                  {stat.label}
                </div>
                <p className="text-slate text-sm font-light max-w-[220px] leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
