"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MapPin, Ruler, Calendar } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
  {
    id: "01",
    title: "The Jubilee Residence",
    type: "Premium Residential",
    location: "Jubilee Hills, Hyderabad",
    size: "12,000 sq.ft",
    year: "2023",
    desc: "A sprawling luxury villa designed for seamless indoor-outdoor living with double-height ceilings and bespoke material finishes.",
    image: "https://picsum.photos/seed/pnk_pr1_elite/800/600",
    category: "residential",
  },
  {
    id: "02",
    title: "Aura Commercial Hub",
    type: "Commercial Execution",
    location: "HITEC City, Hyderabad",
    size: "50,000 sq.ft",
    year: "2022",
    desc: "A state-of-the-art workspace engineered for maximum spatial efficiency with advanced MEP integration.",
    image: "https://picsum.photos/seed/pnk_pr2_elite/800/600",
    category: "commercial",
  },
  {
    id: "03",
    title: "Verdant Villas Phase I",
    type: "Gated Community",
    location: "Kokapet, Hyderabad",
    size: "85,000 sq.ft",
    year: "2023",
    desc: "An exclusive enclave of 15 premium villas, built concurrently with complete turnkey execution.",
    image: "https://picsum.photos/seed/pnk_pr3_elite/800/600",
    category: "residential",
  },
  {
    id: "04",
    title: "Banjara Pavilion",
    type: "Renovation",
    location: "Banjara Hills, Hyderabad",
    size: "8,500 sq.ft",
    year: "2024",
    desc: "Complete structural retrofit and modernization of a heritage property into an elite pavilion.",
    image: "https://picsum.photos/seed/pnk_pr4_elite/800/600",
    category: "renovation",
  },
  {
    id: "05",
    title: "Meridian Office Park",
    type: "Commercial",
    location: "Gachibowli, Hyderabad",
    size: "32,000 sq.ft",
    year: "2024",
    desc: "Modern Grade-A office development with sustainable design principles and smart building systems.",
    image: "https://picsum.photos/seed/pnk_pr5_elite/800/600",
    category: "commercial",
  },
  {
    id: "06",
    title: "The Serenity Estate",
    type: "Premium Residential",
    location: "Gandipet, Hyderabad",
    size: "15,000 sq.ft",
    year: "2024",
    desc: "A lakeside estate featuring cantilevered terraces and panoramic views of the Gandipet reservoir.",
    image: "https://picsum.photos/seed/pnk_pr6_elite/800/600",
    category: "residential",
  },
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "renovation", label: "Renovation" },
];

export function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section className="py-24 lg:py-36 bg-white text-carbon relative overflow-hidden selection:bg-bronze selection:text-white">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#09131c04_1px,transparent_1px),linear-gradient(to_bottom,#09131c04_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-playfair italic text-3xl text-bronze/40">01</span>
              <span className="w-12 h-[1px] bg-bronze" />
              <span className="text-bronze text-xs font-bold tracking-[0.4em] uppercase">Selected Works</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-outfit font-light leading-[1.05] tracking-tighter">
              Featured <br />
              <span className="font-playfair italic font-medium text-bronze">Exhibits.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md"
          >
            <p className="text-slate text-base font-light leading-relaxed">
              A comprehensive look at our flagship deliveries. Each project represents our commitment to structural integrity and architectural vision.
            </p>
          </motion.div>
        </div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-[11px] font-bold tracking-[0.15em] uppercase transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-carbon text-white shadow-sm"
                  : "bg-limestone text-slate hover:text-carbon hover:bg-concrete/50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <Link href="/contact" className="block">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden shadow-premium mb-5">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-carbon/10 group-hover:bg-transparent transition-colors duration-700" />
                    {/* Category badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5">
                      <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-carbon">{project.type}</span>
                    </div>
                    {/* Hover arrow */}
                    <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 shadow-lg">
                      <ArrowRight size={16} className="text-carbon" />
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-playfair italic text-lg text-bronze/40">{project.id}</span>
                      <span className="w-6 h-[1px] bg-bronze" />
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate">{project.year}</span>
                    </div>
                    <h3 className="text-xl font-outfit font-medium text-carbon mb-2 group-hover:text-bronze transition-colors duration-300">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-slate/70 font-light">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={13} className="text-bronze" />
                        {project.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Ruler size={13} className="text-bronze" />
                        {project.size}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 lg:mt-20 text-center"
        >
          <Button asChild className="rounded-full bg-carbon text-white hover:bg-bronze hover:text-white transition-all duration-500 px-8 py-6 h-auto group overflow-hidden relative">
            <Link href="/contact">
              <span className="relative z-10 flex items-center gap-3 tracking-[0.15em] uppercase text-xs font-bold">
                Start Your Project
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-bronze translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
            </Link>
          </Button>
        </motion.div>

      </div>
    </section>
  );
}
