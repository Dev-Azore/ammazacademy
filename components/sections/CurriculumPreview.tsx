"use client";
import { motion } from "framer-motion";
import { CURRICULUM } from "@/content/site-config";
import { BookOpen, PenTool, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "../ui/Button";

export function CurriculumPreview() {
  return (
    <section className="py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-4xl font-bold text-brand-charcoal mb-4">
            What Your Child Will Learn
          </h2>
          <p className="text-gray-600 text-lg">
            Our English & Creativity program is designed to be practical, engaging, and fun.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* English Skills */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-gray-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 text-brand-orange/5">
               <BookOpen size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-brand-orange/10 rounded-xl text-brand-orange">
                  <BookOpen size={28} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-brand-charcoal">{CURRICULUM.english.title}</h3>
              </div>
              <ul className="space-y-6">
                {CURRICULUM.english.items.map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <CheckCircle2 className="text-brand-orange shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-semibold text-lg text-brand-charcoal">{item.title}</h4>
                      <p className="text-gray-600 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Creative Skills */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-brand-charcoal p-8 md:p-12 rounded-[2rem] shadow-xl relative overflow-hidden text-white"
          >
             <div className="absolute top-0 right-0 p-8 text-white/5">
               <PenTool size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-brand-teal/20 rounded-xl text-brand-teal">
                  <PenTool size={28} />
                </div>
                <h3 className="font-heading text-2xl font-bold">{CURRICULUM.creativity.title}</h3>
              </div>
              <ul className="space-y-6">
                {CURRICULUM.creativity.items.map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <CheckCircle2 className="text-brand-teal shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-semibold text-lg">{item.title}</h4>
                      <p className="text-gray-300 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <div className="text-center mt-12">
          <ButtonLink href="/programs/english-creativity" variant="outline" size="lg">
            View Full Program Details
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}