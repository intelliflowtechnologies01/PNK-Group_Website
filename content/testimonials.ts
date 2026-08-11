/**
 * content/testimonials.ts — Single Source of Truth for all testimonial/review content.
 * Data extracted from existing components: TestimonialSection, AboutPrinciples rating block.
 *
 * NOTE: The testimonial in TestimonialSection uses "Verified Client" as the author — not a real name.
 * TODO(owner): Replace with real, verified client testimonials with names and project references.
 */

export interface Testimonial {
  quote: string;
  author: string;
  projectType: string;
  location: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Trustworthy and completes the project on time without any delays. The attention to detail and structural integrity is unmatched.",
    author: "Verified Client",
    projectType: "Residential Construction",
    location: "Hyderabad",
  },
];

export interface RatingInfo {
  rating: string;
  source: string;
  count: string;
  note: string;
}

export const ratingInfo: RatingInfo = {
  rating: "4.9",
  source: "Publicly available directory ratings",
  count: "600+",
  note: "PNK invites prospective clients to review our real work and discuss relevant project references.",
};
