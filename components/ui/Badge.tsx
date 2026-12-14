import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "primary" | "secondary" | "teal" | "outline" | "danger";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "bg-gray-100 text-gray-800": variant === "default",
          "bg-brand-orange/20 text-brand-orange": variant === "primary",
          "bg-brand-charcoal text-white": variant === "secondary",
          "bg-brand-teal/10 text-brand-teal": variant === "teal",
          "border border-gray-200 text-gray-600": variant === "outline",
          "bg-red-100 text-red-600": variant === "danger",
        },
        className
      )}
      {...props}
    />
  );
}