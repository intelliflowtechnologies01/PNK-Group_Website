/**
 * content/projects.ts — Single Source of Truth for all project/portfolio content.
 * Data extracted from existing components: ProjectCollage, ProjectGallery, ProjectMetrics.
 *
 * NOTE: All project data is placeholder content from the original template.
 * TODO(owner): Replace with real project data, real images, and real client testimonials.
 */

export interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  size: string;
  year: string;
  image: string;
  desc: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "The Jubilee Hills Residence",
    category: "Residential",
    location: "Jubilee Hills, HYD",
    size: "12,000 sq ft",
    image: "https://picsum.photos/seed/pnk_proj1_elite/1200/1600",
    year: "2023",
    desc: "A brutalist approach to modern residential living, emphasizing raw concrete and expansive glass facades.",
  },
  {
    id: 2,
    title: "Aura Commercial Plaza",
    category: "Commercial",
    location: "HITEC City, HYD",
    size: "45,000 sq ft",
    image: "https://picsum.photos/seed/pnk_proj2_elite/1600/1000",
    year: "2022",
    desc: "A Grade-A commercial workspace designed for maximum natural light and structural efficiency.",
  },
  {
    id: 3,
    title: "Banjara Pavilion",
    category: "Renovation",
    location: "Banjara Hills, HYD",
    size: "8,500 sq ft",
    image: "https://picsum.photos/seed/pnk_proj3_elite/1000/1200",
    year: "2024",
    desc: "Complete structural retrofit and modernization of a heritage property into an elite pavilion.",
  },
];

export interface ProjectSlide {
  id: string;
  title: string;
  type: string;
  location: string;
  desc: string;
  review: string;
  author: string;
  image: string;
}

export const projectSlides: ProjectSlide[] = [
  {
    id: "01",
    title: "The Jubilee Residence",
    type: "Premium Residential",
    location: "Jubilee Hills, Hyderabad",
    desc: "A sprawling 12,000 sq.ft luxury villa designed for seamless indoor-outdoor living. Featuring double-height ceilings, a private infinity pool, and bespoke material finishes sourced globally.",
    review: "PNK didn't just build our house; they realized our vision with a level of precision and material quality that exceeded all our expectations.",
    author: "Mr. Reddy, Homeowner",
    image: "https://picsum.photos/seed/pnk_pr1_elite_slide/1200/1600",
  },
  {
    id: "02",
    title: "Aura Commercial Hub",
    type: "Commercial Execution",
    location: "HITEC City, Hyderabad",
    desc: "A state-of-the-art 50,000 sq.ft workspace built for modern enterprises. Engineered for maximum spatial efficiency with advanced MEP integration and smart glass facades.",
    review: "The timelines were aggressive, but PNK delivered flawless structural integrity without a single delay. A truly professional contracting partner.",
    author: "Director, Aura Spaces",
    image: "https://picsum.photos/seed/pnk_pr2_elite_slide/1200/1600",
  },
  {
    id: "03",
    title: "Verdant Villas Phase I",
    type: "Gated Community",
    location: "Kokapet, Hyderabad",
    desc: "An exclusive enclave of 15 premium villas, built concurrently. We managed complete turnkey execution from foundational earthworks to final landscape architecture.",
    review: "Managing scale without losing attention to detail is hard. PNK managed every villa as if it was a singular masterpiece.",
    author: "Lead Developer, Verdant",
    image: "https://picsum.photos/seed/pnk_pr3_elite_slide/1200/1600",
  },
];

export interface ProjectMetric {
  value: string;
  label: string;
  desc: string;
}

export const projectMetrics: ProjectMetric[] = [
  { value: "50+", label: "Projects Delivered", desc: "Across residential and commercial sectors in Hyderabad." },
  { value: "1M+", label: "Sq.Ft Constructed", desc: "Total built-up area executed with rigorous quality control." },
  { value: "100%", label: "In-House Execution", desc: "No third-party outsourcing for core structural engineering." },
];
