import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/content/site-config";
import { enquirySchema, formatEnquiryMessage } from "@/lib/enquiry";
import { whatsappUrl } from "@/lib/whatsapp";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  let body: Record<string, unknown>;

  try {
    if (contentType.includes("application/json")) {
      const parsedBody: unknown = await request.json();
      if (
        typeof parsedBody !== "object" ||
        parsedBody === null ||
        Array.isArray(parsedBody)
      ) {
        return NextResponse.json(
          { error: "Please submit valid enquiry details." },
          { status: 400 },
        );
      }
      body = parsedBody as Record<string, unknown>;
    } else if (
      contentType.includes("application/x-www-form-urlencoded") ||
      contentType.includes("multipart/form-data")
    ) {
      body = Object.fromEntries(await request.formData());
    } else {
      return NextResponse.json(
        { error: "Unsupported enquiry format." },
        { status: 415 },
      );
    }
  } catch {
    return NextResponse.json(
      { error: "The enquiry could not be read. Please try again." },
      { status: 400 },
    );
  }

  const result = enquirySchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      {
        error: "Please check the enquiry details and try again.",
        fieldErrors: result.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const redirectUrl = whatsappUrl(
    formatEnquiryMessage(result.data),
    SITE_CONFIG.contact.whatsapp,
  );

  if (!redirectUrl) {
    return NextResponse.json(
      { error: "WhatsApp contact is not configured. Please call us instead." },
      { status: 503 },
    );
  }

  if (contentType.includes("application/json")) {
    return NextResponse.json({ redirectUrl });
  }

  return NextResponse.redirect(redirectUrl, 303);
}