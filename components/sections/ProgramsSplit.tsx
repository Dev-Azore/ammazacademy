"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_CONFIG } from "@/content/site-config";
import { CheckCircle2, Video, MapPin } from "lucide-react";
import { ButtonLink } from "../ui/Button";
import { whatsappUrl } from "@/lib/whatsapp";

export function ProgramsSplit() {
  const [activeTab, setActiveTab] = useState<"physical" | "virtual">("virtual");

  const content = {
    physical: {
      title: "Physical Classes",
      subtitle: "Interactive, in-person learning for teenagers.",
      icon: <MapPin className="text-brand-orange mb-4" size={32} />,
      features: [
        `Days: ${SITE_CONFIG.physical.days}`,
        `Time: ${SITE_CONFIG.physical.time}`,
        "Grouped by: Beginner, Intermediate, Mastery",
        "Location: CBN Quarters, Gate 4"
      ],
      price: SITE_CONFIG.physical.fees.registration,
      priceSub: `Then ${SITE_CONFIG.physical.fees.monthly}`,
      cta: "Reserve Physical Seat"
    },
    virtual: {
      title: "Virtual Classes",
      subtitle: "Interactive, online learning for teens & adults.",
      icon: <Video className="text-brand-teal mb-4" size={32} />,
      features: [
        "3 Sessions / Week",
        "1. Live Class | 2. Review | 3. Presentation",
        "Group Studies OR One-on-One (+₦50k)",
        `Duration: ${SITE_CONFIG.virtual.duration}`
      ],
      price: SITE_CONFIG.virtual.price,
      priceSub: "Full 6-month program",
      cta: "Reserve Virtual Seat"
    }
  };

  const current = content[activeTab];

  return (
    <section id="programs" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-bold text-brand-charcoal mb-4">Choose Your Learning Path</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Whether you prefer in-person interaction or the flexibility of learning from home, we have a tailored program for you.</p>
        </div>

        {/* Tab Toggle */}
        <div className="flex justify-center mb-12">
          <div
            aria-label="Choose a learning format"
            className="bg-gray-100 p-1 rounded-full inline-flex relative"
            role="tablist"
          >
            <button
              aria-controls="program-details"
              aria-selected={activeTab === "virtual"}
              id="program-tab-virtual"
              onClick={() => setActiveTab("virtual")}
              role="tab"
              type="button"
              className={`relative z-10 px-8 py-3 rounded-full font-medium transition-colors ${activeTab === "virtual" ? "text-white" : "text-gray-500 hover:text-brand-charcoal"}`}
            >
              Virtual
            </button>
            <button
              aria-controls="program-details"
              aria-selected={activeTab === "physical"}
              id="program-tab-physical"
              onClick={() => setActiveTab("physical")}
              role="tab"
              type="button"
              className={`relative z-10 px-8 py-3 rounded-full font-medium transition-colors ${activeTab === "physical" ? "text-white" : "text-gray-500 hover:text-brand-charcoal"}`}
            >
              Physical
            </button>
            <motion.div
              className="absolute top-1 bottom-1 rounded-full bg-brand-charcoal"
              initial={false}
              animate={{ left: activeTab === "virtual" ? "4px" : "50%", right: activeTab === "virtual" ? "50%" : "4px" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          </div>
        </div>

        {/* Content Area */}
        <div
          aria-labelledby={`program-tab-${activeTab}`}
          className="max-w-4xl mx-auto bg-brand-cream rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 overflow-hidden relative"
          id="program-details"
          role="tabpanel"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: activeTab === "physical" ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: activeTab === "physical" ? 20 : -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 gap-12"
            >
              <div>
                {current.icon}
                <h3 className="font-heading text-3xl font-bold mb-2">{current.title}</h3>
                <p className="text-gray-600 mb-8">{current.subtitle}</p>
                
                <ul className="space-y-4 mb-8">
                  {current.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700">
                      <CheckCircle2 size={20} className={activeTab === "physical" ? "text-brand-orange" : "text-brand-teal"} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-center bg-white p-8 rounded-2xl shadow-md border border-gray-100">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Tuition</p>
                <div className="text-4xl font-heading font-bold text-brand-charcoal mb-2">{current.price}</div>
                <p className="text-gray-500 mb-8">{current.priceSub}</p>
                <ButtonLink
                  className="w-full"
                  href={
                    whatsappUrl(
                      `Hello Ammaz Academy, I am interested in the ${current.title}.`,
                      SITE_CONFIG.contact.whatsapp,
                    ) ?? "/register"
                  }
                  rel="noopener noreferrer"
                  size="lg"
                  target="_blank"
                >
                  {current.cta}
                </ButtonLink>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}