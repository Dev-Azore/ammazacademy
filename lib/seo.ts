import type { Metadata } from "next";
import { academyName } from "@/lib/constants";

export function createPageMetadata(
  title: string,
  description: string,
): Metadata {
  return {
    title: { absolute: `${title} | ${academyName}` },
    description,
  };
}
