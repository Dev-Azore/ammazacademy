import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  forwardRef,
} from "react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
} from "react";

interface ButtonStyleProps {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonStyleProps {}

export interface ButtonLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
    ButtonStyleProps {
  href: string;
}

function buttonClassName({
  className,
  variant = "primary",
  size = "md",
}: ButtonStyleProps) {
  return cn(
    "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange disabled:pointer-events-none disabled:opacity-50",
    {
      "bg-brand-orange text-white hover:bg-brand-orange/90 shadow-md":
        variant === "primary",
      "bg-brand-charcoal text-white hover:bg-brand-charcoal/90":
        variant === "secondary",
      "border-2 border-brand-orange text-brand-charcoal hover:bg-brand-orange/10":
        variant === "outline",
      "h-9 px-4 text-sm": size === "sm",
      "h-11 px-8 text-base": size === "md",
      "h-14 px-10 text-lg": size === "lg",
    },
    className,
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={buttonClassName({ className, variant, size })}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ href, className, variant, size, ...props }, ref) => (
    <Link
      ref={ref}
      href={href}
      className={buttonClassName({ className, variant, size })}
      {...props}
    />
  ),
);
ButtonLink.displayName = "ButtonLink";