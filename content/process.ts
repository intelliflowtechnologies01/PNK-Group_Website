/**
 * content/process.ts — Single Source of Truth for all process/methodology content.
 * Data extracted from existing components: ExecutionJourney, ProcessSteps, ProcessPrinciples, ProcessFAQ.
 */

export interface ExecutionStep {
  title: string;
  desc: string;
  img: string;
}

export const executionSteps: ExecutionStep[] = [
  {
    title: "Requirement & Site",
    desc: "Initial understanding of the landscape, constraints, and your architectural vision. We evaluate the core purpose before sketching a single line.",
    img: "https://picsum.photos/seed/pnk_step1_elite/800/1000",
  },
  {
    title: "Scope & Estimate",
    desc: "Rigorous coordination of design, deliverables, and absolute clarity on cost structures. No ambiguous assumptions.",
    img: "https://picsum.photos/seed/pnk_step2_elite/800/1000",
  },
  {
    title: "Mobilisation",
    desc: "Formal agreements signed, project schedules locked, and site preparation initiated with precise logistics planning.",
    img: "https://picsum.photos/seed/pnk_step3_elite/800/1000",
  },
  {
    title: "Execution & Updates",
    desc: "Active construction with documented milestones, quality tollgates, and transparent communication channels.",
    img: "https://picsum.photos/seed/pnk_step4_elite/800/1000",
  },
  {
    title: "Review & Finishing",
    desc: "Systematic quality checks, structural inspections, and premium material finishing to meet exacting standards.",
    img: "https://picsum.photos/seed/pnk_step5_elite/800/1000",
  },
  {
    title: "Handover",
    desc: "Final walkthrough, documentation handover, and steadfast post-completion support for total peace of mind.",
    img: "https://picsum.photos/seed/pnk_step6_elite/800/1000",
  },
];

export interface ProcessStage {
  num: string;
  title: string;
  items: string[];
}

export const processStages: ProcessStage[] = [
  {
    num: "01",
    title: "Requirement Discovery",
    items: ["Project goals", "Site & location", "Area & usage constraints", "Timeline expectations", "Budget mapping"],
  },
  {
    num: "02",
    title: "Site Review & Feasibility",
    items: ["Topographical condition", "Access & constraints", "Existing structural assessment", "Approval dependencies"],
  },
  {
    num: "03",
    title: "Scope, Drawings & Estimate",
    items: ["Final deliverables", "Material specifications", "Scope exclusions", "Measurement basis", "Change-control methodology"],
  },
  {
    num: "04",
    title: "Planning & Mobilisation",
    items: ["Master schedule", "Stakeholder responsibilities", "Procurement planning", "Communication framework"],
  },
  {
    num: "05",
    title: "Execution & Visibility",
    items: ["Stage-wise construction", "Real-time site updates", "Issue escalation protocols", "Client decision checkpoints"],
  },
  {
    num: "06",
    title: "Quality Review",
    items: ["Milestone inspections", "Immediate rectification", "Finishes QA/QC", "Client walkthroughs"],
  },
  {
    num: "07",
    title: "Handover & Support",
    items: ["Completion checklists", "As-built documentation", "Pending snag closure", "Warranty support terms"],
  },
];

export interface ProcessPrinciple {
  title: string;
  desc: string;
  icon: "MessageSquare" | "AlertCircle";
}

export const processPrinciples: ProcessPrinciple[] = [
  {
    title: "Communication Promise",
    desc: "We believe in structured, predictable updates rather than chaotic ad-hoc messaging. Your designated point of contact will provide regular milestone updates, site photographs, and clear escalation paths for urgent decisions.",
    icon: "MessageSquare",
  },
  {
    title: "Change Transparency",
    desc: "Construction realities sometimes necessitate changes. At PNK, any deviation from the agreed scope—whether client-requested or site-mandated—is documented, estimated, and approved before execution. No surprise costs at handover.",
    icon: "AlertCircle",
  },
];
