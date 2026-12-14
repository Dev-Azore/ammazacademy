"use client";

import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/content/site-config";
import { usePathname } from "next/navigation";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppFAB() {
  const pathname = usePathname();
  const href = whatsappUrl(
    "Hello Ammaz Academy! I would like to register or ask a question.",
    SITE_CONFIG.contact.whatsapp,
  );

  if (!href || pathname === "/contact" || pathname === "/register") return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-4 right-4 z-50 flex items-center justify-center rounded-full bg-[#25D366] p-3 text-white shadow-xl transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300 sm:bottom-6 sm:right-6 sm:p-4"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle aria-hidden="true" size={24} className="sm:h-7 sm:w-7" />
      <span className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap rounded-md bg-brand-charcoal px-3 py-1 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 sm:block">
        Chat with us
      </span>
    </a>
  );
}