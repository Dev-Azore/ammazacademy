"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "../ui/Button";
import { navigationLinks } from "@/lib/constants";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled || isOpen
          ? "bg-white/95 py-3 shadow-sm backdrop-blur-md"
          : "bg-white/80 py-4 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center gap-2"
          aria-label="Ammaz Academy home"
        >
          <Image
            alt=""
            aria-hidden="true"
            className="h-11 w-11 rounded-full object-contain"
            height={256}
            priority
            src="/logos/ammaz-academy-mark.png"
            width={256}
          />
          <span className="hidden font-heading text-xl font-bold tracking-tight text-brand-charcoal sm:block">
            Ammaz Academy
          </span>
        </Link>

        <div className="hidden items-center gap-4 lg:flex">
          {navigationLinks.map((link) => {
            const isCurrent =
              link.label === "Programs"
                ? pathname.startsWith("/programs/")
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-brand-orange ${
                  isCurrent ? "text-brand-orange" : "text-brand-charcoal/80"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <ButtonLink href="/register" size="sm">
            Register
          </ButtonLink>
        </div>

        <button
          aria-controls={isOpen ? "mobile-navigation" : undefined}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="rounded-lg p-2 text-brand-charcoal transition-colors hover:bg-brand-orange/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          type="button"
        >
          {isOpen ? <X aria-hidden="true" size={26} /> : <Menu aria-hidden="true" size={26} />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-t bg-white px-4 py-4 shadow-lg lg:hidden"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigationLinks.map((link) => {
              const isCurrent =
                link.label === "Programs"
                  ? pathname.startsWith("/programs/")
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-lg p-3 text-base font-medium transition-colors hover:bg-brand-orange/10 ${
                    isCurrent ? "text-brand-orange" : "text-brand-charcoal"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          <ButtonLink
            className="mt-2 w-full"
            href="/register"
            onClick={() => setIsOpen(false)}
          >
            Start registration
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}