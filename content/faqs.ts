/**
 * content/faqs.ts — Single Source of Truth for all FAQ content.
 * Data extracted from existing component: ProcessFAQ.
 */

export interface FAQ {
  q: string;
  a: string;
}

export const faqs: FAQ[] = [
  {
    q: "When is a site visit required?",
    a: "A site visit is essential before finalizing any binding quotation. We conduct this after our initial requirement call confirms we are a good fit for your project.",
  },
  {
    q: "What information is needed for an estimate?",
    a: "For accurate estimates, we need finalized architectural/structural drawings, desired material specifications, and a clear understanding of the site's current condition.",
  },
  {
    q: "How are client changes handled?",
    a: "Changes are treated as a 'Variation Order'. We assess the cost and timeline impact, provide documentation, and proceed only upon your written approval.",
  },
  {
    q: "How are progress and approvals communicated?",
    a: "Through agreed channels—typically structured email updates for approvals and documentation, with WhatsApp or scheduled calls for day-to-day site coordination.",
  },
  {
    q: "What happens at handover?",
    a: "We conduct a joint walkthrough using a completion checklist. Any minor snags are recorded and rectified before final sign-off and transfer of relevant documentation.",
  },
];
