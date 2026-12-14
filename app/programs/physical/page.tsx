import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/content/site-config";
import { whatsappUrl } from "@/lib/whatsapp";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Physical classes",
  "Discover in-person English and creativity classes at Ammaz Academy.",
);

export default function PhysicalPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-orange">
            Learn together in person
          </p>
          <h1 className="mb-6 font-heading text-4xl font-bold text-brand-charcoal sm:text-5xl">
            Physical Classes
          </h1>
          <p className="mb-8 text-xl leading-relaxed text-gray-600">
            Interactive, in-person English and creativity sessions designed to
            help teenagers become confident speakers and storytellers.
          </p>
          <ButtonLink
            href={
              whatsappUrl(
                "Hello Ammaz Academy, I am interested in a physical class.",
                SITE_CONFIG.contact.whatsapp,
              ) ?? "/register"
            }
            rel="noopener noreferrer"
            target="_blank"
          >
            Ask about a seat
          </ButtonLink>
          <p className="mt-3 text-sm text-gray-500">Illustrative classroom image.</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
          <Image
            alt="Illustrative image of students collaborating in a classroom"
            className="object-cover"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            src="/images/ammaz-classroom-physical.jpeg"
          />
        </div>
      </div>
      
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold mb-4">Schedule & Levels</h2>
          <ul className="space-y-3 text-gray-700">
            <li><strong>Days:</strong> {SITE_CONFIG.physical.days}</li>
            <li><strong>Time:</strong> {SITE_CONFIG.physical.time}</li>
            <li><strong>Levels:</strong> Beginner, Intermediate, Mastery</li>
            <li><strong>Location:</strong> {SITE_CONFIG.contact.address}</li>
          </ul>
        </div>
        
        <div className="bg-brand-charcoal text-white p-8 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-brand-orange">Tuition</h2>
          <p className="text-4xl font-heading font-bold mb-2">{SITE_CONFIG.physical.fees.registration}</p>
          <p className="text-gray-300 mb-6">Then {SITE_CONFIG.physical.fees.monthly}</p>
          <ButtonLink className="w-full" href="/register">
            Reserve a Seat
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}