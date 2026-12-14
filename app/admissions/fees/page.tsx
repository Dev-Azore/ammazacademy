import { feeOptions } from "@/content/fees";
import { ButtonLink } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Tuition and fees",
  "Review current published fees for Ammaz Academy physical and virtual programs.",
);

export default function FeesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-32 sm:px-6">
      <header className="mx-auto mb-12 max-w-3xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
          Clear and simple
        </p>
        <h1 className="font-heading text-4xl font-bold text-brand-charcoal sm:text-5xl">
          Tuition &amp; fees
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-600">
          Fees shown are the current published amounts. Contact admissions to
          confirm availability and payment arrangements before registering.
        </p>
      </header>
      <div className="grid gap-5 sm:grid-cols-2">
        {feeOptions.map((option, index) => (
          <article
            key={option.name}
            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
          >
            <p className={`text-sm font-semibold ${index < 2 ? "text-brand-orange" : "text-brand-teal"}`}>
              {index < 2 ? "PHYSICAL CLASSES" : "VIRTUAL CLASSES"}
            </p>
            <h2 className="mt-3 font-heading text-xl font-bold text-brand-charcoal">
              {option.name}
            </h2>
            <p className="mt-2 text-gray-600">{option.description}</p>
            <p className="mt-6 text-2xl font-bold text-brand-charcoal">
              {option.price}
            </p>
          </article>
        ))}
      </div>
      <p className="mt-8 rounded-xl bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        No payment is processed on this website. The academy accepts bank
        transfer and cash only when requested. Confirm payment details directly
        with the academy.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <ButtonLink href="/register">Ask about registration</ButtonLink>
        <ButtonLink href="/admissions/faq" variant="outline">Read FAQs</ButtonLink>
      </div>
    </div>
  );
}