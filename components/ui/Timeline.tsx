import { cn } from "@/lib/utils";

interface TimelineItemProps {
  title: string;
  description: string;
  step: number;
  isLast?: boolean;
  color?: "orange" | "teal";
}

export function Timeline({ items, color = "teal" }: { items: Omit<TimelineItemProps, "isLast" | "color">[], color?: "orange" | "teal" }) {
  return (
    <div className="relative">
      {/* Vertical Line */}
      <div className={cn(
        "absolute left-6 top-2 bottom-2 w-0.5",
        color === "teal" ? "bg-brand-teal/20" : "bg-brand-orange/20"
      )} />

      <div className="space-y-8">
        {items.map((item, index) => (
          <div key={index} className="relative flex items-start gap-6">
            {/* Circle Indicator */}
            <div className={cn(
              "flex items-center justify-center w-12 h-12 rounded-full shrink-0 text-white shadow-md z-10 font-bold",
              color === "teal" ? "bg-brand-teal shadow-brand-teal/30" : "bg-brand-orange shadow-brand-orange/30"
            )}>
              {item.step}
            </div>
            
            {/* Content */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm w-full mt-1 hover:border-gray-200 transition-colors">
              <h4 className="font-heading font-bold text-lg text-brand-charcoal mb-1">{item.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}