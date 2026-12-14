import Link from "next/link";

export default function FeesCTA() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="text-3xl font-bold">Ready to learn more?</h2>
      <p className="mt-4 text-zinc-600">
        Our admissions team can help you choose the right program.
      </p>
      <Link className="mt-5 inline-block font-semibold underline" href="/admissions/fees">
        View admissions and fees
      </Link>
    </section>
  );
}
