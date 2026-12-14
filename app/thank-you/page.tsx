import { CheckCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Thank you",
  "Information about completing your Ammaz Academy enquiry.",
);

export default function ThankYouPage() {
  return (
    <div className="px-4 pb-24 pt-40 text-center">
      <CheckCircle aria-hidden="true" size={72} className="mx-auto mb-6 text-green-500" />
      <h1 className="font-heading text-4xl font-bold text-brand-charcoal">
        Thank you for your interest
      </h1>
      <p className="mx-auto mb-8 mt-4 max-w-xl leading-relaxed text-gray-600">
        Your enquiry is complete only after you send the prepared message in
        WhatsApp. If you have already sent it, our team will follow up using
        the contact details you provided.
      </p>
      <ButtonLink href="/">Return home</ButtonLink>
    </div>
  );
}