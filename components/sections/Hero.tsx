"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ButtonLink } from "../ui/Button";
import { SITE_CONFIG } from "@/content/site-config";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-cream via-white to-amber-50 pb-16 pt-28 sm:pb-20 sm:pt-32">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-orange/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-brand-teal/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center lg:text-left"
        >
          <span className="mb-6 inline-flex rounded-full bg-brand-orange/15 px-4 py-2 text-sm font-semibold text-brand-charcoal">
            Join the First Batch Today
          </span>
          <h1 className="mb-6 font-heading text-4xl font-bold leading-[1.08] text-brand-charcoal sm:text-5xl lg:text-6xl xl:text-7xl">
            Speak with confidence.{" "}
            <span className="text-brand-orange">Think creatively.</span> Shine.
          </h1>
          <p className="mx-auto mb-9 max-w-2xl text-lg leading-relaxed text-gray-600 lg:mx-0 lg:text-xl">
            Our English and creativity classes help learners practise public
            speaking, improve their writing, and express their ideas with
            confidence.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <ButtonLink href="#programs" size="lg" className="w-full sm:w-auto">
              Explore Programs
            </ButtonLink>
            <ButtonLink
              href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=AMMAZ`}
              rel="noopener noreferrer"
              size="lg"
              target="_blank"
              variant="outline"
              className="w-full sm:w-auto"
            >
              Ask us on WhatsApp
            </ButtonLink>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-10 flex flex-wrap justify-center gap-3 text-sm font-medium text-gray-600 lg:justify-start"
          >
            <span className="rounded-full border border-gray-100 bg-white/90 px-4 py-2 shadow-sm">
              Thu &amp; Fri physical classes
            </span>
            <span className="rounded-full border border-gray-100 bg-white/90 px-4 py-2 shadow-sm">
              3x/week virtual classes
            </span>
          </motion.div>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.65 }}
          className="relative mx-auto w-full max-w-2xl"
        >
          <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-brand-orange/20 sm:-inset-4 sm:rounded-[2.5rem]" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-brand-charcoal shadow-2xl sm:rounded-[2rem]">
            <Image
              alt="Illustrative image of students learning together in a classroom"
              className="object-cover"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              src="/images/ammaz-classroom-physical.jpeg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/70 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
              <p className="font-heading text-xl font-bold sm:text-2xl">
                Learn by doing
              </p>
              <p className="mt-1 text-sm text-white/85">
                Illustrative classroom image
              </p>
            </figcaption>
          </div>
          <div className="absolute -bottom-5 -left-2 rounded-2xl border border-white/70 bg-white/95 px-4 py-3 shadow-xl sm:-left-6 sm:px-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Learning paths
            </p>
            <p className="mt-1 font-heading font-bold text-brand-charcoal">
              In person &amp; online
            </p>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}