"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import {
  Home, Building2, Factory, Layers, Compass, Sofa, Hammer, ShieldCheck,
  Droplets, Square, ThermometerSun, PaintRoller, PanelsTopLeft, HardHat,
  ChevronDown, ArrowRight, type LucideIcon
} from "lucide-react";
import { megaMenuColumns } from "@/content/services";
import { EASE_PREMIUM } from "@/lib/motion";
import { useIsMobile } from "@/lib/useIsMobile";

const iconMap: Record<string, LucideIcon> = {
  Home, Building2, Factory, Layers, Compass, Sofa, Hammer, ShieldCheck,
  Droplets, Square, ThermometerSun, PaintRoller, PanelsTopLeft, HardHat,
};

const OPEN_DELAY = 80;
const CLOSE_DELAY = 150;

export function ServicesMegaMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const clearTimers = useCallback(() => {
    if (openTimer.current) { clearTimeout(openTimer.current); openTimer.current = null; }
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
  }, []);

  const openMenu = useCallback(() => {
    if (isMobile) return;
    clearTimers();
    openTimer.current = setTimeout(() => setIsOpen(true), OPEN_DELAY);
  }, [isMobile, clearTimers]);

  const closeMenu = useCallback(() => {
    clearTimers();
    closeTimer.current = setTimeout(() => setIsOpen(false), CLOSE_DELAY);
  }, [clearTimers]);

  // Close on route change
  const prevPath = useRef(pathname);
  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      setIsOpen(false);
      clearTimers();
    }
  }, [pathname, clearTimers]);

  useEffect(() => {
    const handleScroll = () => { if (isOpen) { setIsOpen(false); clearTimers(); } };
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setIsOpen(false); clearTimers(); } };
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-mega-menu]")) { setIsOpen(false); clearTimers(); }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClick);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [isOpen, clearTimers]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const handleTriggerClick = () => {
    if (isMobile) return;
    setIsOpen(prev => !prev);
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
      e.preventDefault();
      setIsOpen(true);
    }
  };

  return (
    <div
      data-mega-menu
      className="relative h-full flex items-center"
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
    >
      {/* Trigger */}
      <button
        className={`relative px-5 h-full flex items-center group text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${
          isOpen ? "text-carbon" : "text-slate hover:text-carbon"
        }`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls="services-mega-panel"
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className={`relative z-10 transition-colors duration-500 ${isOpen ? "text-carbon" : ""}`}>
          Services
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: EASE_PREMIUM }}
          className="ml-1.5 inline-flex"
        >
          <ChevronDown size={12} className={isOpen ? "text-bronze" : "text-slate/50"} />
        </motion.div>
        {/* Hover background */}
        <div className="absolute inset-x-2 inset-y-1.5 bg-concrete/30 scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] rounded-sm" />
        {/* Active underline */}
        <div className={`absolute bottom-1.5 left-5 right-5 h-[2px] bg-bronze origin-left transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
      </button>

      {/* Invisible bridge — prevents flicker when cursor moves from trigger to panel */}
      {isOpen && <div className="absolute top-full left-0 right-0 h-4" onMouseEnter={openMenu} onMouseLeave={closeMenu} />}

      {/* Mega Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="services-mega-panel"
            role="menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[860px] max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-premium-lg border border-concrete/60 overflow-hidden z-50"
            onMouseEnter={openMenu}
            onMouseLeave={closeMenu}
          >
            {/* Top bronze hairline */}
            <div className="h-[2px] bg-gradient-to-r from-transparent via-bronze to-transparent" />

            <div className="flex">
              {/* 3 service columns */}
              <div className="flex-1 grid grid-cols-3 gap-0 p-6">
                {megaMenuColumns.map((col, colIdx) => (
                  <div key={col.category} className={colIdx > 0 ? "pl-6 border-l border-concrete/40" : ""}>
                    {/* Category header */}
                    <div className="text-bronze text-[10px] font-bold tracking-[0.25em] uppercase mb-4 px-3">
                      {col.category}
                    </div>
                    {/* Items */}
                    <div className="space-y-1">
                      {col.items.map((item, itemIdx) => {
                        const Icon = iconMap[item.icon] || Square;
                        return (
                          <motion.div
                            key={item.slug}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.3,
                              delay: 0.05 + colIdx * 0.03 + itemIdx * 0.03,
                              ease: EASE_PREMIUM,
                            }}
                          >
                            <Link
                              href={item.href}
                              role="menuitem"
                              className="group flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-limestone transition-colors duration-200 border-l-2 border-transparent hover:border-bronze"
                              onClick={() => setIsOpen(false)}
                            >
                              <div className="w-8 h-8 rounded-lg bg-limestone flex items-center justify-center shrink-0 group-hover:bg-bronze/10 transition-colors duration-200">
                                <Icon size={15} className="text-slate group-hover:text-bronze transition-colors duration-200" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-[13px] font-semibold text-carbon group-hover:text-bronze transition-colors duration-200 leading-tight">
                                  {item.label}
                                </div>
                                <div className="text-[11px] text-slate/70 mt-0.5 leading-tight">
                                  {item.shortDesc}
                                </div>
                              </div>
                            </Link>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Feature tile — 4th column */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="w-[220px] shrink-0 bg-carbon p-6 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
                <div className="relative z-10">
                  <div className="text-bronze text-[10px] font-bold tracking-[0.25em] uppercase mb-4">
                    Not sure where to start?
                  </div>
                  <p className="text-white/70 text-sm font-light leading-relaxed mb-6">
                    Book a free site consultation. We&apos;ll assess your plot and recommend the right approach.
                  </p>
                </div>
                <Link
                  href="/contact"
                  role="menuitem"
                  className="relative z-10 group flex items-center gap-2 text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:text-bronze transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Book a Consultation
                  <ArrowRight size={13} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
