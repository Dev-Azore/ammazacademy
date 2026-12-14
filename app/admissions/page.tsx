import Link from "next/link";
import { programs } from "@/content/programs";
import { ButtonLink } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Admissions",
  "Explore Ammaz Academy programs, current fees, and registration steps.",
);

export default function AdmissionsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-32 sm:px-6">
      <header className="max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
          Take the next step
        </p>
        <h1 className="font-heading text-4xl font-bold text-brand-charcoal sm:text-5xl">
          Admissions
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-600">
          Find a program, review the current fees, and message our team to learn
          about availability and registration.
        </p>
      </header>

      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold text-brand-charcoal">
          Choose a learning path
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {programs.map((program) => (
            <Link
              key={program.slug}
              href={`/programs/${program.slug}`}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-lg"
            >
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  program.status === "enrolling"
                    ? "bg-green-50 text-green-700"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {program.status === "enrolling" ? "Enquiries open" : "Coming soon"}
              </span>
              <h3 className="mt-4 font-heading text-xl font-bold text-brand-charcoal group-hover:text-brand-orange">
                {program.title}
              </h3>
              <p className="mt-2 leading-relaxed text-gray-600">
                {program.description}
              </p>
              <span className="mt-5 inline-block font-semibold text-brand-orange">
                View program <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 rounded-3xl bg-brand-cream p-7 sm:grid-cols-2 sm:p-9">
        <div>
          <h2 className="font-heading text-xl font-bold text-brand-charcoal">
            Registration steps
          </h2>
          <p className="mt-2 leading-relaxed text-gray-600">
            Contact admissions to confirm a suitable class and learn about
            payment and availability.
          </p>
          <Link className="mt-4 inline-block font-semibold text-brand-orange hover:underline" href="/admissions/how-to-register">
            How to register
          </Link>
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-brand-charcoal">
            Fees and questions
          </h2>
          <p className="mt-2 leading-relaxed text-gray-600">
            Review the published fees or browse answers to common questions.
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link className="font-semibold text-brand-orange hover:underline" href="/admissions/fees">
              Fees
            </Link>
            <Link className="font-semibold text-brand-orange hover:underline" href="/admissions/faq">
              Frequently asked questions
            </Link>
          </div>
        </div>
      </section>

      <div className="mt-10">
        <ButtonLink href="/register" size="lg">
          Start registration
        </ButtonLink>
      </div>
    </div>
  );
}
