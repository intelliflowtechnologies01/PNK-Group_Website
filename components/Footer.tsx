import Link from "next/link";
import { Button } from "./ui/button";
import { company } from "@/content/company";

export function Footer() {
  return (
    <footer className="bg-carbon text-limestone pt-20 pb-8 px-4 md:px-8 border-t border-concrete">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-outfit font-semibold text-2xl tracking-tight text-white">
              PNK<span className="text-bronze">.</span>
            </span>
          </Link>
          <p className="text-white/70 text-sm leading-relaxed max-w-xs">
            {company.tagline} From ground-up residential and commercial construction to renovation and specialised civil works.
          </p>
        </div>

        <div>
          <h4 className="font-outfit text-lg font-medium text-white mb-4">Services</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link href="/services" className="hover:text-bronze transition-colors">Residential Construction</Link></li>
            <li><Link href="/services" className="hover:text-bronze transition-colors">Commercial Construction</Link></li>
            <li><Link href="/services" className="hover:text-bronze transition-colors">Renovation & Remodelling</Link></li>
            <li><Link href="/services" className="hover:text-bronze transition-colors">Specialised Civil Works</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-outfit text-lg font-medium text-white mb-4">Contact</h4>
          <address className="not-italic space-y-3 text-sm text-white/70">
            <p>{company.address.streetLine1}<br />{company.address.streetLine2}<br />{company.address.city}, {company.address.region} - {company.address.postalCode}</p>
            <p><a href={`tel:${company.phoneRaw}`} className="hover:text-bronze transition-colors">{company.phone}</a></p>
            <p><a href={`https://wa.me/${company.whatsapp}`} className="hover:text-bronze transition-colors">WhatsApp Us</a></p>
          </address>
        </div>

        <div>
          <h4 className="font-outfit text-lg font-medium text-white mb-4">Next Steps</h4>
          <p className="text-white/70 text-sm mb-4">
            Share your project location and approximate area to start a structured discussion.
          </p>
          <Button asChild variant="default" className="w-full">
            <Link href="/contact">Discuss Your Project</Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
        <p>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
        {/* TODO(owner): Privacy & Terms pages will be built in Phase 7. Uncomment when ready. */}
        {/* <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </div> */}
      </div>
    </footer>
  );
}
