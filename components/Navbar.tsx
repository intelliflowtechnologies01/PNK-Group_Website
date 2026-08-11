"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { usePathname } from "next/navigation";
import { company } from "@/content/company";
import { AnnouncementBar } from "./AnnouncementBar";
import { ServicesMegaMenu } from "./ServicesMegaMenu";
import { megaMenuColumns } from "@/content/services";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "Process", path: "/process" },
  { name: "About", path: "/about" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  const menuVars = {
    initial: { scaleY: 0 },
    animate: { 
      scaleY: 1,
      transition: { duration: 0.5, ease: [0.12, 0, 0.39, 0] as const }
    },
    exit: { 
      scaleY: 0,
      transition: { delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }
    }
  };

  const containerVars = {
    initial: { transition: { staggerChildren: 0.09, staggerDirection: -1 } },
    open: { transition: { delayChildren: 0.3, staggerChildren: 0.09, staggerDirection: 1 } },
  };

  const linkVars = {
    initial: { y: "30vh", transition: { duration: 0.5, ease: [0.37, 0, 0.63, 1] as const } },
    open: { y: 0, transition: { duration: 0.7, ease: [0, 0.55, 0.45, 1] as const } },
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full flex flex-col items-center pointer-events-none">

      {/* Announcement Bar */}
      <div className="w-full pointer-events-auto relative z-50">
        <AnnouncementBar />
      </div>

      {/* Main Navbar */}
      <div className="w-full px-4 sm:px-6 md:px-8 pointer-events-none flex justify-center relative z-50">
        <motion.div 
          className={`pointer-events-auto transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] relative flex items-center justify-between w-full ${
            isScrolled && !isOpen
              ? "max-w-5xl bg-white/95 backdrop-blur-xl border border-white shadow-[0_16px_40px_-12px_rgba(0,0,0,0.12)] rounded-full mt-3 px-6 sm:px-8 h-[56px]"
              : isOpen
                ? "max-w-full bg-carbon border-transparent rounded-none mt-0 px-4 md:px-8 h-[64px]"
                : "max-w-6xl bg-limestone/90 backdrop-blur-md border border-white/40 shadow-sm rounded-full mt-3 px-6 sm:px-8 h-[64px]"
          }`}
        >
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-2 z-50 group relative shrink-0"
            onClick={() => setIsOpen(false)}
          >
            <span className={`font-outfit font-bold tracking-tighter relative z-10 transition-all duration-500 ${
              isScrolled && !isOpen ? 'text-xl' : 'text-2xl'
            } ${isOpen ? 'text-white' : 'text-carbon'}`}>
              PNK<span className="text-bronze group-hover:text-carbon transition-colors duration-300">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center justify-center gap-0.5 z-50 h-full flex-1 px-6">
            {/* Home */}
            <Link 
              href="/" 
              aria-current={pathname === "/" ? "page" : undefined}
              className="relative px-5 h-full flex items-center group text-[11px] font-bold tracking-[0.2em] uppercase transition-colors text-slate hover:text-carbon"
            >
              <span className={`relative z-10 transition-colors duration-500 ${pathname === "/" ? "text-carbon" : ""}`}>
                Home
              </span>
              <div className="absolute inset-x-2 inset-y-1.5 bg-concrete/30 scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] rounded-sm" />
              <div className={`absolute bottom-1.5 left-5 right-5 h-[2px] bg-bronze origin-left transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${pathname === "/" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>

            {/* Services Mega Menu */}
            <ServicesMegaMenu />

            {/* Projects, Process, About */}
            {navLinks.filter(l => l.name !== "Home").map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link 
                  key={link.path}
                  href={link.path} 
                  aria-current={isActive ? "page" : undefined}
                  className="relative px-5 h-full flex items-center group text-[11px] font-bold tracking-[0.2em] uppercase transition-colors text-slate hover:text-carbon"
                >
                  <span className={`relative z-10 transition-colors duration-500 ${isActive ? "text-carbon" : ""}`}>
                    {link.name}
                  </span>
                  <div className="absolute inset-x-2 inset-y-1.5 bg-concrete/30 scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] rounded-sm" />
                  <div className={`absolute bottom-1.5 left-5 right-5 h-[2px] bg-bronze origin-left transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </Link>
              );
            })}
          </nav>
          
          {/* Desktop CTA */}
          <div className="hidden lg:flex shrink-0 items-center z-50">
            <Button asChild className={`rounded-full group overflow-hidden relative px-6 transition-all duration-500 ${
              isScrolled && !isOpen
                ? 'h-9 bg-carbon text-white shadow-lg hover:shadow-xl hover:scale-105'
                : isOpen
                  ? 'h-10 bg-white text-carbon border border-white'
                  : 'h-10 bg-transparent text-carbon border border-carbon/30 hover:text-white'
            }`}>
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                <span className="relative z-10 flex items-center gap-2 tracking-[0.15em] uppercase text-[10px] font-bold">
                  Let&apos;s Talk
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className={`absolute inset-0 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                  isScrolled && !isOpen ? 'bg-bronze' : isOpen ? 'bg-bronze' : 'bg-carbon'
                }`} />
              </Link>
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className={`lg:hidden p-2 z-50 rounded-full transition-colors relative shrink-0 ${isOpen ? 'text-white hover:bg-white/10' : 'text-carbon hover:bg-concrete/30'}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            <motion.div
              animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </motion.div>
          </button>
        </motion.div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVars}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 bg-carbon z-40 lg:hidden origin-top pointer-events-auto"
          >
            <div className="h-full flex flex-col justify-center px-8 sm:px-12 pt-24 pb-12 overflow-y-auto">
              <motion.div
                variants={containerVars}
                initial="initial"
                animate="open"
                exit="initial"
                className="flex flex-col gap-6"
              >
                {/* Home link first */}
                <div className="overflow-hidden">
                  <motion.div variants={linkVars}>
                    <Link 
                      href="/" 
                      onClick={() => setIsOpen(false)} 
                      aria-current={pathname === "/" ? "page" : undefined}
                      className="text-4xl sm:text-5xl font-outfit text-white hover:text-bronze transition-colors flex items-center gap-4 group"
                    >
                      <span className="text-sm font-inter text-bronze/50 font-medium w-6 group-hover:text-bronze transition-colors">01</span>
                      Home
                    </Link>
                  </motion.div>
                </div>

                {/* Services accordion — second position */}
                <div className="overflow-hidden">
                  <motion.div variants={linkVars}>
                    <MobileServicesAccordion onClose={() => setIsOpen(false)} />
                  </motion.div>
                </div>

                {/* Remaining nav links: Projects, Process, About */}
                {navLinks.filter(l => l.name !== "Home").map((link, i) => (
                  <div key={i} className="overflow-hidden">
                    <motion.div variants={linkVars}>
                      <Link 
                        href={link.path} 
                        onClick={() => setIsOpen(false)} 
                        aria-current={pathname === link.path ? "page" : undefined}
                        className="text-4xl sm:text-5xl font-outfit text-white hover:text-bronze transition-colors flex items-center gap-4 group"
                      >
                        <span className="text-sm font-inter text-bronze/50 font-medium w-6 group-hover:text-bronze transition-colors">0{i+3}</span>
                        {link.name}
                      </Link>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="mt-16 pt-12 border-t border-white/10 flex flex-col gap-6"
              >
                <div>
                  <div className="text-bronze text-xs font-semibold tracking-[0.2em] uppercase mb-2">Contact Us</div>
                  <a href={`tel:${company.phoneRaw}`} className="text-xl text-white hover:text-bronze transition-colors block">{company.phone}</a>
                </div>
                <Button asChild className="rounded-none bg-white text-carbon hover:bg-bronze hover:text-white border border-white group overflow-hidden relative py-6 text-sm tracking-widest uppercase font-semibold">
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    <span className="relative z-10">Discuss Your Project</span>
                    <div className="absolute inset-0 bg-bronze translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileServicesAccordion({ onClose }: { onClose: () => void }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div>
      {/* Accordion trigger */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        className="text-4xl sm:text-5xl font-outfit text-white hover:text-bronze transition-colors flex items-center gap-4 group w-full"
      >
        <span className="text-sm font-inter text-bronze/50 font-medium w-6 group-hover:text-bronze transition-colors">02</span>
        Services
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown size={24} className="text-bronze" />
        </motion.div>
      </button>

      {/* Accordion content */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-6 pl-10 flex flex-col gap-6">
              {megaMenuColumns.map((col) => (
                <div key={col.category}>
                  <div className="text-bronze text-[10px] font-bold tracking-[0.25em] uppercase mb-3">
                    {col.category}
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {col.items.map((item) => (
                      <Link
                        key={item.slug}
                        href={item.href}
                        onClick={onClose}
                        className="text-lg text-white/70 hover:text-bronze transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
