"use client";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/content/site-config";
import { Video, BookOpen, Mic, MapPin } from "lucide-react";

export function HowItWorks() {
  const virtualSteps = [
    { icon: Video, title: "Live Class", desc: SITE_CONFIG.virtual.weekly[0].focus },
    { icon: BookOpen, title: "Review Session", desc: SITE_CONFIG.virtual.weekly[1].focus },
    { icon: Mic, title: "Presentation Day", desc: SITE_CONFIG.virtual.weekly[2].focus },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-4xl font-bold text-brand-charcoal mb-4">
            How Our Classes Work
          </h2>
          <p className="text-gray-600 text-lg">
            Friendly, active sessions where every child gets a turn to speak and participate.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Virtual Timeline */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-brand-teal/10 rounded-lg text-brand-teal"><Video size={24} /></div>
              <h3 className="font-heading text-2xl font-bold">Virtual Schedule (3x / Week)</h3>
            </div>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-brand-teal before:via-brand-teal/50 before:to-transparent">
              {virtualSteps.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative flex items-start gap-6"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-brand-teal text-white shrink-0 shadow-lg shadow-brand-teal/30 z-10">
                    <step.icon size={18} />
                  </div>
                  <div className="bg-brand-cream p-5 rounded-2xl border border-gray-100 w-full shadow-sm">
                    <h4 className="font-bold text-lg text-brand-charcoal mb-1">{step.title}</h4>
                    <p className="text-gray-600 text-sm">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Physical Overview */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-brand-orange/10 rounded-lg text-brand-orange"><MapPin size={24} /></div>
              <h3 className="font-heading text-2xl font-bold">Physical Classes</h3>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-brand-charcoal text-white p-8 rounded-3xl shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/20 rounded-bl-full" />
              <h4 className="text-2xl font-bold mb-2">In-Person Learning</h4>
              <p className="text-gray-300 mb-6">Interactive sessions focused on real-time speaking and feedback.</p>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between border-b border-gray-700 pb-2">
                  <span className="text-gray-400">Days</span>
                  <span className="font-semibold">{SITE_CONFIG.physical.days}</span>
                </div>
                <div className="flex justify-between border-b border-gray-700 pb-2">
                  <span className="text-gray-400">Time</span>
                  <span className="font-semibold">{SITE_CONFIG.physical.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Levels</span>
                  <span className="font-semibold">Beginner to Mastery</span>
                </div>
              </div>

              <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10">
                <p className="text-sm font-medium text-brand-orange mb-1">Presentation Days</p>
                <p className="text-sm text-gray-300">Parents are invited to watch their children showcase their new skills.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}