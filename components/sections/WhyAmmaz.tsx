"use client";
import { motion } from "framer-motion";
import { WHY_AMMAZ } from "@/content/site-config";
import { Sparkles, Shield, Star, Rocket, type LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Shield,
  Star,
  Rocket,
};

export function WhyAmmaz() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-4xl font-bold text-brand-charcoal mb-4">
            Why Ammaz Academy Is Special
          </h2>
          <p className="text-gray-600 text-lg">
            We don&apos;t just teach; we build confidence, creativity, and real-world communication skills.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_AMMAZ.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-brand-cream p-8 rounded-3xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-orange mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <Icon size={28} strokeWidth={2.5} />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3 text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}