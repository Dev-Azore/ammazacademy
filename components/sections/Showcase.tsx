import Link from "next/link";
import Image from "next/image";

export default function Showcase() {
  return (
    <section className="bg-brand-cream px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-orange">
            Learning in action
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-brand-charcoal sm:text-4xl">
            The first showcase is on its way
          </h2>
          <p className="mt-4 leading-relaxed text-gray-600">
            Presentation days will give learners a place to share their stories,
            speeches, and creative projects.
          </p>
          <p className="mt-3 text-sm text-gray-500">
            Illustrative classroom imagery; not photographs of enrolled
            students.
          </p>
          <Link className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-charcoal underline decoration-brand-orange decoration-2 underline-offset-4" href="/showcase">
            Visit the showcase <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="relative col-span-2 aspect-[16/8] overflow-hidden rounded-3xl bg-gray-200 shadow-lg">
            <Image
              alt="Illustrative image of students working together on classroom activities"
              className="object-cover transition-transform duration-700 hover:scale-105"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              src="/images/ammaz-classroom-showcase.jpeg"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-brand-charcoal">
              Student collaboration
            </span>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-200 shadow-md">
            <Image
              alt="Illustrative image of an in-person classroom"
              className="object-cover transition-transform duration-700 hover:scale-105"
              fill
              sizes="(max-width: 768px) 50vw, 30vw"
              src="/images/ammaz-classroom-physical.jpeg"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-200 shadow-md">
            <Image
              alt="Illustrative image of a virtual learning session"
              className="object-cover transition-transform duration-700 hover:scale-105"
              fill
              sizes="(max-width: 768px) 50vw, 30vw"
              src="/images/ammaz-classroom-virtual.jpeg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
