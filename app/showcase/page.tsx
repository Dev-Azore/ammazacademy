import Link from "next/link";
import Image from "next/image";
import { BookOpen, Lightbulb, Mic2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Student showcase",
  "See the kinds of stories, presentations, and projects Ammaz Academy learners are preparing.",
);

const showcaseActivities = [
  {
    icon: BookOpen,
    image: "/images/ammaz-classroom-showcase.jpeg",
    imageAlt: "Illustrative image of students collaborating on classwork",
    title: "Stories and writing",
    description:
      "Learners practise shaping ideas into stories, poems, and clear written work.",
  },
  {
    icon: Mic2,
    image: "/images/ammaz-classroom-virtual.jpeg",
    imageAlt: "Illustrative image of students attending a virtual learning session",
    title: "Speeches and presentations",
    description:
      "Presentation days give students a supportive place to share what they have learned.",
  },
  {
    icon: Lightbulb,
    image: "/images/ammaz-classroom-physical.jpeg",
    imageAlt: "Illustrative image of students learning together in person",
    title: "Creative projects",
    description:
      "Students develop an idea, make something from it, and explain their choices.",
  },
];

export default function ShowcasePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6">
      <header className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
          Learning in action
        </p>
        <h1 className="font-heading text-4xl font-bold text-brand-charcoal sm:text-5xl">
          Student Showcase
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-600">
          We are preparing our first collection of student work. Presentation
          days will give families a chance to see learners share their stories,
          speeches, and creative projects.
        </p>
      </header>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {showcaseActivities.map(({ icon: Icon, image, imageAlt, title, description }) => (
          <article
            key={title}
            className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-gray-200">
              <Image
                alt={imageAlt}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                src={image}
              />
            </div>
            <div className="p-6 sm:p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
                <Icon aria-hidden="true" size={22} />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-brand-charcoal">
                {title}
              </h2>
              <p className="mt-3 leading-relaxed text-gray-600">{description}</p>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-14 rounded-3xl bg-brand-cream px-6 py-10 text-center sm:px-10">
        <h2 className="font-heading text-2xl font-bold text-brand-charcoal">
          Help a learner get ready to shine
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">
          Explore the program or talk with admissions about upcoming classes.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Images are illustrative and are not photographs of enrolled students.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/programs/english-creativity">
            Explore the program
          </ButtonLink>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border-2 border-brand-orange px-6 py-3 font-semibold text-brand-charcoal transition-colors hover:bg-brand-orange/10"
          >
            Contact admissions
          </Link>
        </div>
      </section>
    </div>
  );
}