"use client";

import Link from "next/link";
import { Phone, MessageCircle, FileText } from "lucide-react";
import { company } from "@/content/company";

export function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-concrete lg:hidden flex divide-x divide-concrete shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <a href={`tel:${company.phoneRaw}`} className="flex-1 py-3 flex flex-col items-center justify-center text-carbon hover:bg-limestone transition-colors">
        <Phone size={18} className="mb-1" />
        <span className="text-[10px] font-medium uppercase tracking-wider">Call</span>
      </a>
      <a href={`https://wa.me/${company.whatsapp}`} className="flex-1 py-3 flex flex-col items-center justify-center text-carbon hover:bg-limestone transition-colors">
        <MessageCircle size={18} className="mb-1" />
        <span className="text-[10px] font-medium uppercase tracking-wider">WhatsApp</span>
      </a>
      <Link href="/contact" className="flex-1 py-3 flex flex-col items-center justify-center bg-bronze text-white hover:bg-bronze/90 transition-colors">
        <FileText size={18} className="mb-1" />
        <span className="text-[10px] font-medium uppercase tracking-wider">Discuss</span>
      </Link>
    </div>
  );
}
