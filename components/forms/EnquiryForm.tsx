"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AlertCircle, Loader2 } from "lucide-react";
import { SITE_CONFIG } from "@/content/site-config";
import { enquirySchema } from "@/lib/enquiry";
import { Button } from "../ui/Button";

type FormData = z.infer<typeof enquirySchema>;

export function EnquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      parentName: "",
      phone: "",
      childAge: undefined,
      interest: "physical",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result: { error?: string; redirectUrl?: string } = await res.json();
      if (!res.ok) {
        setSubmitError(result.error ?? "We couldn't prepare your enquiry. Please try again.");
        return;
      }

      if (!result.redirectUrl) {
        setSubmitError("We couldn't open WhatsApp. Please use the contact details below.");
        return;
      }

      window.location.assign(result.redirectUrl);
    } catch {
      setSubmitError(
        "We couldn't connect to WhatsApp. Please try again or call the academy.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      action="/api/enquiry"
      method="post"
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-3xl border border-gray-100 bg-white p-6 shadow-lg sm:p-8"
    >
      <div>
        <label htmlFor="parentName" className="mb-1 block text-sm font-medium text-gray-700">
          Parent/guardian name
        </label>
        <input
          id="parentName"
          autoComplete="name"
          required
          {...register("parentName")}
          className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-brand-orange"
          placeholder="Your name"
          aria-invalid={Boolean(errors.parentName)}
          aria-describedby={errors.parentName ? "parentName-error" : undefined}
        />
        {errors.parentName && (
          <p id="parentName-error" className="mt-1 text-sm text-red-600">
            {errors.parentName.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-medium text-gray-700">
          Phone number (WhatsApp preferred)
        </label>
        <input
          id="phone"
          autoComplete="tel"
          required
          {...register("phone")}
          type="tel"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-brand-orange"
          placeholder="+234..."
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
        />
        {errors.phone && (
          <p id="phone-error" className="mt-1 text-sm text-red-600">
            {errors.phone.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="childAge" className="mb-1 block text-sm font-medium text-gray-700">
            Learner&apos;s age
          </label>
          <select
            id="childAge"
            required
            {...register("childAge")}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-brand-orange"
            aria-invalid={Boolean(errors.childAge)}
            aria-describedby={errors.childAge ? "childAge-error" : undefined}
          >
            <option value="">Select...</option>
            <option value="under-10">Under 10</option>
            <option value="10-13">10 - 13</option>
            <option value="14-17">14 - 17</option>
            <option value="adult">Adult/Mature Learner</option>
          </select>
          {errors.childAge && (
            <p id="childAge-error" className="mt-1 text-sm text-red-600">
              {errors.childAge.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="interest" className="mb-1 block text-sm font-medium text-gray-700">
            Program interest
          </label>
          <select
            id="interest"
            required
            {...register("interest")}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-brand-orange"
          >
            <option value="physical">Physical</option>
            <option value="virtual">Virtual</option>
            <option value="both">Both</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-700">
          Message (optional)
        </label>
        <textarea
          id="message"
          {...register("message")}
          rows={4}
          maxLength={1000}
          className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-brand-orange"
          placeholder="Any questions or details you'd like to share?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-red-600">
            {errors.message.message}
          </p>
        )}
      </div>

      {submitError && (
        <p className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
          <AlertCircle aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
          {submitError}
        </p>
      )}
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden="true" className="mr-2 animate-spin" size={20} />
            Preparing WhatsApp message...
          </>
        ) : (
          "Continue to WhatsApp"
        )}
      </Button>
      <p className="text-center text-xs leading-relaxed text-gray-500" aria-live="polite">
        Your details will be prepared as a WhatsApp message to{" "}
        <span className="font-semibold text-brand-charcoal">
          {SITE_CONFIG.contact.phones[0]}
        </span>
        . Review the message and press Send in WhatsApp to submit your enquiry.
      </p>
    </form>
  );
}