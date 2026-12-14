import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Terms of use",
  "Terms and general information for using the Ammaz Academy website.",
);

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
        Ammaz Academy
      </p>
      <h1 className="font-heading text-4xl font-bold text-brand-charcoal">
        Terms of use
      </h1>
      <p className="mt-6 leading-relaxed text-gray-600">
        This website provides general information about Ammaz Academy and its
        learning programs. By using it, you agree to use the information and
        links responsibly.
      </p>
      <div className="mt-8 space-y-6">
        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-charcoal">
            Program information
          </h2>
          <p className="mt-2 leading-relaxed text-gray-600">
            Schedules, availability, and fees may change. Please confirm current
            details with the academy before making plans or payments.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-charcoal">
            Registration and payments
          </h2>
          <p className="mt-2 leading-relaxed text-gray-600">
            Submitting an enquiry does not confirm enrollment or make a payment.
            The academy will explain the current registration steps directly.
            Do not send payment details through this website.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-charcoal">
            External services
          </h2>
          <p className="mt-2 leading-relaxed text-gray-600">
            WhatsApp and telephone links open services operated by third
            parties. Their own terms and privacy policies apply when you use
            them.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-charcoal">
            Contact
          </h2>
          <p className="mt-2 leading-relaxed text-gray-600">
            If you have a question about these terms, please{" "}
            <Link className="underline" href="/contact">contact the academy</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}