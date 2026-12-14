import { RegisterForm } from "@/components/forms/RegisterForm";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Register",
  "Share your registration interest with Ammaz Academy and continue securely through WhatsApp.",
);

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <header className="mb-10 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
          Ammaz Academy admissions
        </p>
        <h1 className="font-heading text-4xl font-bold text-brand-charcoal sm:text-5xl">
          Start your registration
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">
          Share a few details and we&apos;ll prepare a WhatsApp message for our
          admissions team. You can review it before you choose to send.
        </p>
      </header>

      <RegisterForm />

      <p className="mt-6 text-center text-sm text-gray-500">
        No payment is taken on this website. Our team will explain current fees
        and registration steps after you contact us.
      </p>
    </div>
  );
}
