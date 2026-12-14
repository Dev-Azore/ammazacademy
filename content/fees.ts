import { SITE_CONFIG } from "@/content/site-config";

export const feeOptions = [
  {
    name: "Physical class registration",
    description: "One-time registration fee.",
    price: SITE_CONFIG.physical.fees.registration,
  },
  {
    name: "Physical monthly tuition",
    description: "Monthly tuition after registration.",
    price: SITE_CONFIG.physical.fees.monthly,
  },
  {
    name: "Virtual group program",
    description: `Full ${SITE_CONFIG.virtual.duration} group program.`,
    price: SITE_CONFIG.virtual.price,
  },
  {
    name: "Virtual one-on-one option",
    description: "Optional one-on-one tutoring program.",
    price: SITE_CONFIG.virtual.oneOnOnePrice,
  },
] as const;
