import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "About",
  "Learn about Ammaz Academy's hands-on approach to English, creativity, and confident communication.",
);

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-32 sm:px-6">
      <header className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
          About Ammaz Academy
        </p>
        <h1 className="font-heading text-4xl font-bold text-brand-charcoal sm:text-5xl">
          Helping learners find their voice
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-600">
          We help young people communicate with confidence, think creatively,
          and take pride in the work they make.
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6 text-lg leading-relaxed text-gray-600">
          <p>
            Many learners have good ideas but feel shy when speaking in front
            of others, writing a story, or sharing their point of view. Ammaz
            Academy creates a supportive place to practise those skills.
          </p>
          <p>
            Our current focus is English Language and Creativity. Students
            practise speaking, reading, writing, storytelling, and presenting
            through guided, hands-on activities.
          </p>
          <p className="font-medium text-brand-charcoal">
            Learning by doing is at the heart of our approach: learners make
            things, share ideas, receive feedback, and build confidence one
            step at a time.
          </p>
        </div>
        <aside className="rounded-3xl bg-brand-charcoal p-8 text-white">
          <h2 className="font-heading text-2xl font-bold">Our approach</h2>
          <ul className="mt-6 space-y-4 text-gray-200">
            <li className="border-b border-white/10 pb-4">
              Small, supportive learning experiences
            </li>
            <li className="border-b border-white/10 pb-4">
              Practice in speaking, writing, and creative thinking
            </li>
            <li>Real opportunities to present and reflect</li>
          </ul>
        </aside>
      </div>
      <div className="mt-12 flex justify-center">
        <a
          href="/programs/english-creativity"
          className="rounded-full bg-brand-orange px-7 py-3 font-semibold text-white transition-colors hover:bg-brand-orange/90"
        >
          Explore English &amp; Creativity
        </a>
      </div>
    </div>
  );
}