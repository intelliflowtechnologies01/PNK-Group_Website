/**
 * content/services.ts — Single Source of Truth for all service-related content.
 * Data extracted from existing components: CoreCapabilities, PlanningSection, SpecializedOfferings, ServiceStandards.
 */

export interface CoreCapability {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  image: string;
}

export const coreCapabilities: CoreCapability[] = [
  {
    id: "residential",
    title: "Residential Construction",
    subtitle: "Build a Home",
    desc: "Bespoke residential construction shaped around your site, vision and absolute quality expectations. Every detail meticulously crafted for living.",
    tags: ["Villas", "Independent Houses", "Gated Communities"],
    image: "https://picsum.photos/seed/pnk_res_elite_1/800/1000",
  },
  {
    id: "commercial",
    title: "Commercial Construction",
    subtitle: "Develop a Space",
    desc: "Precision-engineered commercial developments designed for scale, functionality, and performance. Built for modern business needs.",
    tags: ["Office Buildings", "Retail Spaces", "Warehouses"],
    image: "https://picsum.photos/seed/pnk_com_elite_2/800/1000",
  },
  {
    id: "turnkey",
    title: "Turnkey Projects",
    subtitle: "Design-to-Delivery",
    desc: "A singular point of accountability. We seamlessly integrate architectural design, structural engineering, and interior execution into one delivery model.",
    tags: ["Design", "Execution", "Interiors"],
    image: "https://picsum.photos/seed/pnk_turn_elite_3/800/1000",
  },
];

// ═══════════════════════════════════════════════════════════
// MEGA-MENU SERVICE TAXONOMY
// Drives: Navbar mega-dropdown, Home services showcase, Services page
// 3-column layout for desktop mega-panel
// ═══════════════════════════════════════════════════════════

export interface MegaMenuItem {
  slug: string;
  label: string;
  shortDesc: string;
  icon: string; // lucide icon name
  href: string;
}

export interface MegaMenuColumn {
  category: string;
  items: MegaMenuItem[];
}

export const megaMenuColumns: MegaMenuColumn[] = [
  {
    category: "Construction",
    items: [
      {
        slug: "residential",
        label: "Residential Construction",
        shortDesc: "Villas · Duplex · Independent Houses",
        icon: "Home",
        href: "/services#residential",
      },
      {
        slug: "commercial",
        label: "Commercial Construction",
        shortDesc: "Offices · Retail · Mixed-use",
        icon: "Building2",
        href: "/services#commercial",
      },
      {
        slug: "industrial",
        label: "Industrial Construction",
        shortDesc: "Sheds · Warehouses",
        icon: "Factory",
        href: "/services#industrial",
      },
      {
        slug: "turnkey",
        label: "Turnkey / Design-to-Delivery",
        shortDesc: "Single-point accountability",
        icon: "Layers",
        href: "/services#turnkey",
      },
    ],
  },
  {
    category: "Design & Interiors",
    items: [
      {
        slug: "architecture",
        label: "Architecture Design",
        shortDesc: "Structural & spatial design",
        icon: "Compass",
        href: "/services#architecture",
      },
      {
        slug: "interior-design",
        label: "Interior Design & Execution",
        shortDesc: "Premium finishes & fit-out",
        icon: "Sofa",
        href: "/services#interior-design",
      },
      {
        slug: "renovation",
        label: "Home Renovation & Remodeling",
        shortDesc: "Systematic upgrades",
        icon: "Hammer",
        href: "/services#renovation",
      },
      {
        slug: "retrofit",
        label: "Structural Retrofit & Restoration",
        shortDesc: "Repair & reinforce",
        icon: "ShieldCheck",
        href: "/services#retrofit",
      },
    ],
  },
  {
    category: "Specialized Civil Works",
    items: [
      {
        slug: "waterproofing",
        label: "Waterproofing",
        shortDesc: "Seepage & leakage solutions",
        icon: "Droplets",
        href: "/services#waterproofing",
      },
      {
        slug: "structural-glazing",
        label: "Structural Glazing",
        shortDesc: "Glass facade systems",
        icon: "Square",
        href: "/services#structural-glazing",
      },
      {
        slug: "heat-proofing",
        label: "Heat Proofing",
        shortDesc: "Thermal insulation",
        icon: "ThermometerSun",
        href: "/services#heat-proofing",
      },
      {
        slug: "protective-coatings",
        label: "Protective Coatings",
        shortDesc: "Surface protection",
        icon: "PaintRoller",
        href: "/services#protective-coatings",
      },
      {
        slug: "dry-cladding",
        label: "Dry Cladding",
        shortDesc: "Facade & wall cladding",
        icon: "PanelsTopLeft",
        href: "/services#dry-cladding",
      },
      {
        slug: "civil-contracts",
        label: "All Types of Civil Contracts",
        shortDesc: "General civil works",
        icon: "HardHat",
        href: "/services#civil-contracts",
      },
    ],
  },
];

export interface PlanningService {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
  link: string;
}

export const planningServices: PlanningService[] = [
  {
    id: "residential",
    title: "Residential",
    subtitle: "Build a Home",
    desc: "Bespoke residential construction shaped around your site, vision and absolute quality expectations. Every detail meticulously crafted for living.",
    image: "https://picsum.photos/seed/pnk_res_elite/1200/1600",
    link: "/services#residential",
  },
  {
    id: "commercial",
    title: "Commercial",
    subtitle: "Develop a Space",
    desc: "Precision-engineered commercial developments designed for scale, functionality, and performance. Built for modern business needs.",
    image: "https://picsum.photos/seed/pnk_com_elite/1200/1600",
    link: "/services#commercial",
  },
  {
    id: "renovation",
    title: "Renovation",
    subtitle: "Upgrade & Restore",
    desc: "Careful, systematic upgrades that breathe new life into existing structures without compromising their original integrity.",
    image: "https://picsum.photos/seed/pnk_ren_elite/1200/1600",
    link: "/services#renovation",
  },
  {
    id: "specialised",
    title: "Specialised",
    subtitle: "Civil & Structural",
    desc: "Complex structural repairs, foundational work, and advanced civil engineering solutions executed with surgical precision.",
    image: "https://picsum.photos/seed/pnk_civ_elite/1200/1600",
    link: "/services#specialised",
  },
];

export interface SpecializedOffering {
  title: string;
  desc: string;
  icon: "ShieldCheck" | "Cpu" | "HardHat" | "PenTool";
}

export const specializedOfferings: SpecializedOffering[] = [
  {
    title: "Structural Audits & Reinforcement",
    desc: "Rigorous assessment of existing structures, implementing necessary retrofits and reinforcement strategies to ensure absolute safety and compliance.",
    icon: "ShieldCheck",
  },
  {
    title: "Smart Infrastructure Integration",
    desc: "Embedding advanced automation, IoT frameworks, and energy-efficient systems seamlessly into the structural blueprint from day one.",
    icon: "Cpu",
  },
  {
    title: "Project Management Consultancy",
    desc: "Independent oversight of third-party contractors, ensuring adherence to quality standards, budgetary constraints, and project timelines.",
    icon: "HardHat",
  },
  {
    title: "Interior Execution",
    desc: "Translating complex interior design concepts into flawless reality with specialized carpentry, MEP coordination, and premium material finishes.",
    icon: "PenTool",
  },
];

export interface ServiceStandard {
  num: string;
  title: string;
  desc: string;
}

export const serviceStandards: ServiceStandard[] = [
  {
    num: "01",
    title: "Material Integrity",
    desc: "We source directly from certified manufacturers, ensuring every component meets structural grades without compromise or substitution.",
  },
  {
    num: "02",
    title: "Engineering Compliance",
    desc: "Every structural element is cross-verified against architectural diagrams and municipal regulations before execution.",
  },
  {
    num: "03",
    title: "Timeline Precision",
    desc: "Advanced scheduling and real-time site logistics prevent cascading delays, ensuring handover dates are respected.",
  },
];

export interface CostPackage {
  id: string;
  name: string;
  price: number;
  desc: string;
}

export const costPackages: CostPackage[] = [
  { id: "basic", name: "Basic", price: 1800, desc: "Standard quality materials, functional finishes." },
  { id: "premium", name: "Premium", price: 2100, desc: "Branded materials, enhanced electricals & plumbing." },
  { id: "luxury", name: "Luxury", price: 2400, desc: "Premium fittings, teak wood doors, Italian marble." },
  { id: "royal", name: "Royal", price: 2800, desc: "Ultra-luxury, imported finishes, smart home tech." },
];
