/**
 * content/company.ts — Single Source of Truth for all PNK Constructions company facts.
 * Change a value here → it propagates everywhere (Navbar, Footer, MobileStickyBar, SEO, JSON-LD).
 */

export const company = {
  name: "PNK Constructions",
  legalName: "PNK Group of Constructions",
  tagline: "Built with precision. Managed with clarity.",
  description:
    "Construction company in Hyderabad — residential, commercial, renovation, and specialised civil works.",

  // Contact
  phone: "+91 94936 78153",
  phoneRaw: "+919493678153",
  whatsapp: "919493678153",
  whatsappMessage:
    "Hello PNK Team, I am planning a project in Hyderabad.",
  email: null as string | null, // TODO(owner): Provide official email address

  // Address
  address: {
    streetLine1: "Plot No. 108, Venkateswara Nagar Colony,",
    streetLine2: "Meerpet, H B Colony, Moula Ali,",
    city: "Secunderabad",
    region: "Hyderabad",
    postalCode: "500040",
    state: "Telangana",
    country: "India",
  },

  // Location
  area: "Moula Ali, Hyderabad",
  serviceAreas: [
    "Tarnaka",
    "Secunderabad",
    "Moula Ali",
    "ECIL",
    "Cherlapally",
    "Alwal",
    "Kukatpally",
    "Gandipet",
    "Puppalaguda",
    "Qutubullapur",
    "Begumpet",
  ],

  // Hours
  hours: "Monday – Saturday, 09:00 – 18:00 IST",

  // Founded
  foundedYear: 2006,

  // Stats — reconciled from existing components.
  // NOTE: CredibilityBanner uses "15+ Years", AboutStory says "nearly two decades" (founded 2006 → ~18 years).
  //       ProjectMetrics uses "50+ Projects", "1M+ Sq.Ft", "100% In-House".
  //       AboutPrinciples shows "4.9 Public Rating" with "600+ public ratings" in AboutStory.
  // TODO(owner): Verify and reconcile these numbers. Using the most conservative values from existing components.
  stats: {
    yearsExperience: "15+",
    projectsDelivered: "50+",
    sqftConstructed: "1M+",
    inHouseExecution: "100%",
    publicRating: "4.9",
    publicRatingCount: "600+",
  },

  // Social / External links
  mapsUrl: "https://maps.google.com",

  // Social media — TODO(owner): Provide real social media URLs
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    youtube: null as string | null, // TODO(owner): Add if applicable
  },

  // Announcement bar messages — rotate or update as needed
  announcements: [
    "Now accepting projects for Q1 2026 — limited slots",
    "Free site consultation for bookings before March",
    "New: Smart home integration packages available",
  ],

  // URL — used for SEO metadataBase
  // TODO(owner): Set the production domain when deployed
  siteUrl: "https://pnkconstructions.in",
} as const;

export type Company = typeof company;
