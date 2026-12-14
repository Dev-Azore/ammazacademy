import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Privacy notice",
  "Learn how Ammaz Academy handles enquiry information and WhatsApp handoffs.",
);

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
        Ammaz Academy
      </p>
      <h1 className="font-heading text-4xl font-bold text-brand-charcoal">
        Privacy notice
      </h1>
      <p className="mt-6 leading-relaxed text-gray-600">
        When you submit an enquiry, this website briefly receives the details
        needed to prepare a WhatsApp message. Your details are shared with the
        academy only if you choose to send that message in WhatsApp.
      </p>
      <div className="mt-8 space-y-6">
        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-charcoal">
            What information is included
          </h2>
          <p className="mt-2 leading-relaxed text-gray-600">
            The enquiry may include a parent or guardian name, phone number,
            learner age range, program interest, and a message you choose to
            provide.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-charcoal">
            How the enquiry is handled
          </h2>
          <p className="mt-2 leading-relaxed text-gray-600">
            The website does not currently store enquiries in an academy
            database or send them by email. After you send a message, the
            academy uses it to respond to your enquiry and discuss registration.
            WhatsApp&apos;s own privacy terms apply to messages sent through its
            service.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-charcoal">
            Questions or changes
          </h2>
          <p className="mt-2 leading-relaxed text-gray-600">
            For questions about an enquiry or this notice, contact the academy
            using the details on the <Link className="underline" href="/contact">contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}