import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/content/site-config";
import { MapPin, Phone } from "lucide-react";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="bg-brand-charcoal pt-16 pb-8 text-white">
      <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 gap-12 px-4 md:grid-cols-3">
        <div>
          <div className="mb-6 flex items-center gap-2">
            <Image
              alt=""
              aria-hidden="true"
              className="h-9 w-9 rounded-full object-contain"
              height={256}
              src="/logos/ammaz-academy-mark.png"
              width={256}
            />
            <h3 className="font-heading text-2xl font-bold">Ammaz Academy</h3>
          </div>
          <p className="mb-6 text-sm leading-relaxed text-gray-300">
            {SITE_CONFIG.tagline}
          </p>
        </div>

        <div>
          <h4 className="mb-6 font-heading text-lg font-semibold text-brand-orange">
            Explore
          </h4>
          <ul className="space-y-3 text-gray-300">
            <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
            <li><Link href="/about" className="transition-colors hover:text-white">About</Link></li>
            <li><Link href="/programs/physical" className="transition-colors hover:text-white">Physical classes</Link></li>
            <li><Link href="/programs/virtual" className="transition-colors hover:text-white">Virtual classes</Link></li>
            <li><Link href="/programs/english-creativity" className="transition-colors hover:text-white">English &amp; creativity</Link></li>
            <li><Link href="/programs/technology-science" className="transition-colors hover:text-white">Technology &amp; science</Link></li>
            <li><Link href="/showcase" className="transition-colors hover:text-white">Showcase</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-6 font-heading text-lg font-semibold text-brand-orange">
            Get in touch
          </h4>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start gap-3">
              <MapPin aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-brand-orange" />
              <span>{SITE_CONFIG.contact.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-brand-orange" />
              <div className="flex flex-col">
                {SITE_CONFIG.contact.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="transition-colors hover:text-white"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </li>
            <li className="pt-2">
              <Link href="/contact" className="font-semibold text-brand-orange hover:underline">
                Contact admissions
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-gray-700 px-4 pt-8 text-center text-sm text-gray-400">
        ©{" "}
        <Suspense fallback={<span className="inline-block w-[3ch]" aria-hidden="true" />}>
          <CurrentYear />
        </Suspense>{" "}
        Ammaz Academy. All rights reserved.
        <div className="mt-3 flex justify-center gap-5">
          <Link href="/privacy" className="hover:text-white">Privacy</Link>
          <Link href="/terms" className="hover:text-white">Terms</Link>
        </div>
      </div>
    </footer>
  );
}