import { Accordion } from "@/components/ui/Accordion";
import { faqItems } from "@/content/faq";

export function FAQ() {
  return (
    <section className="py-24 bg-brand-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-bold text-brand-charcoal mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-lg">
            Everything you need to know about our classes and policies.
          </p>
        </div>

        <Accordion items={faqItems} />
        
      </div>
    </section>
  );
}