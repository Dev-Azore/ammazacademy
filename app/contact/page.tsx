import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/content/site-config";
import { ButtonLink } from "@/components/ui/Button";
import { whatsappUrl } from "@/lib/whatsapp";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Contact",
  "Contact Ammaz Academy admissions with questions about programs and registration.",
);

export default function ContactPage() {
  const contactMessage = `Hello Ammaz Academy! ${SITE_CONFIG.contact.keyword} - I have a question.`;
  const contactHref =
    whatsappUrl(contactMessage, SITE_CONFIG.contact.whatsapp) ?? "/register";

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="font-heading text-5xl font-bold mb-4">Get in Touch</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">Have a question or ready to enroll? Fill out the form or reach us directly on WhatsApp.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left Column - Contact Info */}
        <div className="space-y-8">
          <div className="bg-brand-charcoal text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/20 rounded-bl-full" />
            <h2 className="text-2xl font-bold mb-6 font-heading">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-xl shrink-0"><Phone size={24} className="text-brand-orange" /></div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Call or WhatsApp</p>
                  {SITE_CONFIG.contact.phones.map(phone => (
                    <p key={phone} className="font-medium">{phone}</p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-xl shrink-0"><MapPin size={24} className="text-brand-orange" /></div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Location</p>
                  <p className="font-medium">{SITE_CONFIG.contact.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-brand-orange/10 p-8 rounded-3xl border border-brand-orange/20">
            <h3 className="font-bold text-xl mb-3 flex items-center gap-2"><MessageCircle className="text-brand-orange" /> Fastest Response</h3>
            <p className="text-gray-700 mb-6">
              Send the word{" "}
              <strong className="text-brand-orange">
                &quot;{SITE_CONFIG.contact.keyword}&quot;
              </strong>{" "}
              on WhatsApp to reserve a seat or ask questions.
            </p>
            <ButtonLink
              className="w-full bg-[#25D366] text-white hover:bg-[#20b858]"
              href={contactHref}
              rel="noopener noreferrer"
              target="_blank"
            >
              Chat on WhatsApp
            </ButtonLink>
          </div>
        </div>

        {/* Right Column - Form */}
        <div>
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}