import { SITE_CONFIG } from "@/content/site-config";

export const academyName = SITE_CONFIG.name;

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs/physical" },
  { label: "Admissions", href: "/admissions" },
  { label: "Showcase", href: "/showcase" },
  { label: "FAQ", href: "/admissions/faq" },
  { label: "Contact", href: "/contact" },
] as const;
