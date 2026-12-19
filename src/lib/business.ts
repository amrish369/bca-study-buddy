// Business settings for paid services. Fill these in to switch the order buttons on.
// WhatsApp number: country code + number, digits only (e.g. "919876543210").
export const WHATSAPP_NUMBER: string = "";

export const PREMIUM_PLAN = {
  name: "Premium Semester Pass",
  priceInr: 49,
  period: "semester",
  benefits: [
    {
      en: "All solved assignments for your programme",
      hi: "आपके प्रोग्राम के सभी हल किए गए असाइनमेंट",
    },
    {
      en: "Unlimited AI answers in the Assignment Maker",
      hi: "असाइनमेंट मेकर में असीमित AI उत्तर",
    },
    { en: "English and Hindi medium", hi: "अंग्रेज़ी और हिन्दी माध्यम" },
    { en: "Handwritten-style printable PDF", hi: "हस्तलिखित शैली की प्रिंट करने योग्य PDF" },
  ],
} as const;

/** Fixed price per course for a scanned handwritten assignment PDF. null = price not set yet. */
export const HANDWRITTEN_PRICE_PER_COURSE_INR: number | null = null;
export const HANDWRITTEN_DELIVERY = {
  en: "Scanned PDF on WhatsApp/email in 5–7 days",
  hi: "स्कैन की हुई PDF, 5–7 दिन में WhatsApp/ईमेल पर",
} as const;

export function whatsappLink(message: string) {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
