import { FAQ } from "@/components/sections/FAQ";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Frequently asked questions",
  "Answers to common questions about Ammaz Academy programs, registration, and classes.",
);

export default function FAQPage() {
  return (
    <div className="pt-20 min-h-screen">
      <FAQ />
    </div>
  );
}