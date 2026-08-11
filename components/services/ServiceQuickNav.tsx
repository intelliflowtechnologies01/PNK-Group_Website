"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Home, Building2, Layers } from "lucide-react";

const services = [
  { id: "residential", label: "Residential", icon: Home },
  { id: "commercial", label: "Commercial", icon: Building2 },
  { id: "turnkey", label: "Turnkey", icon: Layers },
];

export function ServiceQuickNav() {
  const [active, setActive] = useState("residential");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    services.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -40% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="sticky top-[72px] z-40 bg-limestone/95 backdrop-blur-md border-b border-carbon/5"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-center gap-1 sm:gap-2 py-3">
          {services.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <Link
                key={id}
                href={`#${id}`}
                className={`relative flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-full text-[11px] font-bold tracking-[0.15em] uppercase transition-all duration-300 ${
                  isActive
                    ? "bg-carbon text-white shadow-sm"
                    : "text-slate hover:text-carbon hover:bg-carbon/5"
                }`}
              >
                <Icon size={13} className={isActive ? "text-bronze" : "text-slate/50"} />
                {label}
                {isActive && (
                  <motion.div
                    layoutId="service-nav-active"
                    className="absolute -bottom-[1px] left-4 right-4 h-[2px] bg-bronze"
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
