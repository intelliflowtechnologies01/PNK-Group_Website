"use client";

import { Phone, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { company } from "@/content/company";

export function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // Rotate announcements every 4 seconds
  useEffect(() => {
    if (company.announcements.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % company.announcements.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 100 && currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsVisible(true);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`w-full bg-carbon text-limestone transition-all duration-500 overflow-hidden border-b border-white/5 ${
        isVisible ? "h-[40px] opacity-100" : "h-0 opacity-0"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-12 h-full max-w-7xl">
        <div className="flex items-center justify-between h-full gap-4">

          {/* Left — Premium quality + location */}
          <div className="hidden sm:flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase whitespace-nowrap shrink-0">
            <span className="text-bronze">&#9670;</span>
            <span className="text-white/90">Premium Quality Construction</span>
            <span className="text-white/20">|</span>
            <span className="text-white/60 flex items-center gap-1">
              <MapPin size={10} className="text-bronze" />
              Hyderabad
            </span>
          </div>

          {/* Center — Rotating announcements */}
          <div className="flex-1 flex items-center justify-center min-w-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-[10px] md:text-[11px] font-medium tracking-[0.15em] uppercase text-white/70 text-center truncate"
              >
                <span className="text-bronze mr-2">&#9733;</span>
                {company.announcements[currentIndex]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right — Contact + Social */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${company.phoneRaw}`}
              className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.15em] uppercase text-white/60 hover:text-white transition-colors"
            >
              <Phone size={11} className="text-bronze" />
              <span>{company.phone}</span>
            </a>
            <span className="w-px h-3 bg-white/10" />
            <div className="flex items-center gap-3">
              <a
                href={company.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/40 hover:text-bronze transition-colors"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a
                href={company.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-white/40 hover:text-bronze transition-colors"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a
                href={company.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/40 hover:text-bronze transition-colors"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Mobile — Just phone */}
          <a
            href={`tel:${company.phoneRaw}`}
            className="sm:hidden flex items-center gap-1.5 text-[10px] font-bold tracking-[0.15em] uppercase text-white/60 shrink-0"
          >
            <Phone size={11} className="text-bronze" />
            <span>Call</span>
          </a>
        </div>
      </div>
    </div>
  );
}
