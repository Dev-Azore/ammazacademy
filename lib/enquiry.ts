import { z } from "zod";

export const enquirySchema = z.object({
  parentName: z.string().trim().min(2, "Please enter your name.").max(100),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter a phone number.")
    .max(25)
    .refine(
      (value) => value.replace(/\D/g, "").length >= 8,
      "Please enter a valid phone number.",
    ),
  childAge: z.enum(["under-10", "10-13", "14-17", "adult"], {
    error: "Please select an age range.",
  }),
  interest: z.enum(["physical", "virtual", "both"], {
    error: "Please select a program interest.",
  }),
  message: z.string().trim().max(1000, "Please keep your message under 1000 characters.").optional(),
});

export type EnquiryData = z.infer<typeof enquirySchema>;

export function formatEnquiryMessage(data: EnquiryData) {
  return [
    "Hello Ammaz Academy, I would like to enquire about registration.",
    `Parent/guardian: ${data.parentName}`,
    `Phone: ${data.phone}`,
    `Learner age: ${data.childAge}`,
    `Program interest: ${data.interest}`,
    data.message ? `Message: ${data.message}` : undefined,
  ]
    .filter(Boolean)
    .join("\n");
}
