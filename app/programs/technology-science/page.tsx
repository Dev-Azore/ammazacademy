import { Laptop, FlaskConical } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/content/site-config";
import { whatsappUrl } from "@/lib/whatsapp";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Technology and science",
  "Learn about the planned technology and science program at Ammaz Academy.",
);

export default function TechSciencePage() {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 text-center">
      <div className="flex justify-center gap-6 mb-8 text-brand-orange">
        <Laptop size={64} />
        <FlaskConical size={64} />
      </div>
      <h1 className="font-heading text-5xl font-bold mb-6">Technology & Science</h1>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
        We are currently perfecting our students&apos; communication and
        creative skills. Our Technology and Science curriculum is coming soon
        to help your child grow into a well-rounded future leader.
      </p>
      <div className="bg-brand-cream p-8 rounded-2xl inline-block border border-gray-100">
        <p className="font-medium text-lg mb-4">Want to be notified when we launch?</p>
        <ButtonLink
          href={
            whatsappUrl(
              "Hello Ammaz Academy, please let me know when the Technology and Science program launches.",
              SITE_CONFIG.contact.whatsapp,
            ) ?? "/contact"
          }
          rel="noopener noreferrer"
          size="lg"
          target="_blank"
        >
          Ask about the launch
        </ButtonLink>
        <p className="mt-4 text-sm text-gray-500">
          This opens WhatsApp; the academy does not yet have an automated waitlist.
        </p>
      </div>
    </div>
  );
}