export function whatsappUrl(message: string, phoneNumber?: string): string | null {
  const phone = phoneNumber ?? process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const normalizedPhone = phone?.replace(/\D/g, "");

  if (!normalizedPhone) return null;

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}
