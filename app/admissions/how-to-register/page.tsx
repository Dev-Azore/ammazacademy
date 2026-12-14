import { SITE_CONFIG } from "@/content/site-config";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, Banknote, CalendarCheck, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "How to register",
  "Learn how to enquire, choose a learning track, and complete registration with Ammaz Academy.",
);

export default function HowToRegisterPage() {
  const steps = [
    {
      icon: MessageCircle,
      title: "1. Send Us a Message",
      desc: "Reach out via WhatsApp or Call. Send the keyword 'AMMAZ' to let us know you're interested."
    },
    {
      icon: CalendarCheck,
      title: "2. Choose Your Track",
      desc: "Decide between our Physical Classes (Thu & Fri) or our Virtual Classes (3x/week). Let us know your preferred schedule."
    },
    {
      icon: Banknote,
      title: "3. Make Payment",
      desc: "Complete your registration via Bank Transfer. (Cash payments are accepted if you specifically request it)."
    }
  ];

  return (
    <div className="pt-32 pb-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">How to Register</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">Joining the Ammaz Academy family is simple. Follow these steps to secure your child&apos;s spot.</p>
      </div>

      <div className="space-y-6 mb-16">
        {steps.map((step, i) => (
          <div key={i} className="flex flex-col md:flex-row items-start md:items-center gap-6 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-brand-orange shrink-0">
              <step.icon size={32} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-brand-charcoal text-white p-8 md:p-12 rounded-3xl text-center shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl" />
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-4 font-heading">Ready to Join the First Batch?</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">Give your child a place to find their voice, build confidence, and grow their talent.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <ButtonLink
              href={
                whatsappUrl(
                  `Hello Ammaz Academy, ${SITE_CONFIG.contact.keyword}. I would like to ask about registration.`,
                  SITE_CONFIG.contact.whatsapp,
                ) ?? "/contact"
              }
              rel="noopener noreferrer"
              size="lg"
              target="_blank"
              className="w-full bg-[#25D366] text-white hover:bg-[#20b858] sm:w-auto"
            >
              <MessageCircle aria-hidden="true" className="mr-2" size={20} />
              WhatsApp us now
            </ButtonLink>
            <ButtonLink
              href="/admissions/fees"
              size="lg"
              variant="outline"
              className="w-full border-white text-white hover:bg-white/10 sm:w-auto"
            >
              View fees <ArrowRight aria-hidden="true" className="ml-2" size={20} />
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}