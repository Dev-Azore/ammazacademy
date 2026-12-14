import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/content/site-config";
import { whatsappUrl } from "@/lib/whatsapp";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Virtual classes",
  "Explore flexible online English and creativity classes at Ammaz Academy.",
);

export default function VirtualPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-teal">
            Learn from wherever you are
          </p>
          <h1 className="mb-6 font-heading text-4xl font-bold text-brand-charcoal sm:text-5xl">
            Virtual Classes
          </h1>
          <p className="mb-8 text-xl leading-relaxed text-gray-600">
            Flexible, online English and creativity sessions for teenagers and
            mature learners, with live lessons, review, and presentation
            practice.
          </p>
          <ButtonLink
            href={
              whatsappUrl(
                "Hello Ammaz Academy, I am interested in a virtual class.",
                SITE_CONFIG.contact.whatsapp,
              ) ?? "/register"
            }
            rel="noopener noreferrer"
            target="_blank"
          >
            Ask about virtual classes
          </ButtonLink>
          <p className="mt-3 text-sm text-gray-500">Illustrative classroom image.</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
          <Image
            alt="Illustrative image of learners using computers in a virtual learning suite"
            className="object-cover"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            src="/images/ammaz-classroom-virtual.jpeg"
          />
        </div>
      </div>
      
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold mb-4">How It Works</h2>
          <ul className="space-y-3 text-gray-700">
            {SITE_CONFIG.virtual.weekly.map((day, i) => (
              <li key={i} className="border-b border-gray-50 pb-2">
                <strong className="text-brand-teal">{i + 1}. {day.type}:</strong> {day.focus}
              </li>
            ))}
            <li className="pt-2"><strong>Requirements:</strong> Phone/Tablet/Laptop + Zoom/Meet/WhatsApp.</li>
          </ul>
        </div>
        
        <div className="bg-brand-charcoal text-white p-8 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-brand-teal">Tuition</h2>
          <p className="text-4xl font-heading font-bold mb-2">{SITE_CONFIG.virtual.price}</p>
          <p className="text-gray-300 mb-6">Full 6-month program (Group)</p>
          <p className="text-sm text-brand-teal mb-6">Need 1-on-1? Add ₦50,000</p>
          <ButtonLink className="w-full" href="/register" variant="outline">
            Reserve a Seat
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}