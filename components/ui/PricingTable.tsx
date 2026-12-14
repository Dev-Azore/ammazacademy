import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "./Button";

interface PricingPlan {
  name: string;
  description: string;
  price: string;
  period?: string;
  features: string[];
  ctaText: string;
  ctaLink: string;
  isPopular?: boolean;
  accentColor?: "orange" | "teal";
}

export function PricingTable({ plans }: { plans: PricingPlan[] }) {
  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      {plans.map((plan, index) => (
        <div
          key={index}
          className={cn(
            "relative bg-white rounded-3xl p-8 border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl",
            plan.isPopular ? "border-brand-orange shadow-lg" : "border-gray-200 shadow-sm"
          )}
        >
          {plan.isPopular && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-orange text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Most Popular
            </div>
          )}
          
          <div className="mb-6">
            <h3 className="font-heading text-2xl font-bold text-brand-charcoal mb-2">{plan.name}</h3>
            <p className="text-gray-500 text-sm">{plan.description}</p>
          </div>

          <div className="mb-6 pb-6 border-b border-gray-100">
            <span className="text-4xl font-heading font-bold text-brand-charcoal">{plan.price}</span>
            {plan.period && <span className="text-gray-500 ml-2">{plan.period}</span>}
          </div>

          <ul className="space-y-4 mb-8">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                <CheckCircle2 
                  size={18} 
                  className={cn("shrink-0 mt-0.5", plan.accentColor === "teal" ? "text-brand-teal" : "text-brand-orange")} 
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <ButtonLink
            className="w-full"
            href={plan.ctaLink}
            rel={plan.ctaLink.startsWith("http") ? "noopener noreferrer" : undefined}
            target={plan.ctaLink.startsWith("http") ? "_blank" : undefined}
            variant={plan.isPopular ? "primary" : "outline"}
          >
            {plan.ctaText}
          </ButtonLink>
        </div>
      ))}
    </div>
  );
}