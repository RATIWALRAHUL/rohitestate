// Shared client+server validation for the inquiry form, so both sides agree on the same rules.

const INDIA_PHONE = /^(\+91[\s-]?)?[6-9]\d{9}$/;
const INTL_PHONE = /^\+[1-9]\d{7,14}$/;

export interface InquiryInput {
  name: string;
  phone: string;
  visitDate?: string;
  message?: string;
  honeypot?: string;
}

export function validateInquiry(input: InquiryInput): string | null {
  const name = input.name.trim();
  if (name.length < 2 || name.length > 80) {
    return "Please enter your full name (2–80 characters).";
  }

  const phone = input.phone.trim().replace(/[\s-]/g, "");
  if (!INDIA_PHONE.test(phone) && !INTL_PHONE.test(phone)) {
    return "Please enter a valid Indian (10-digit) or international phone number.";
  }

  if (input.visitDate) {
    const date = new Date(input.visitDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(date.getTime()) || date < today) {
      return "Preferred visit date can't be in the past.";
    }
  }

  if (input.message && input.message.length > 2000) {
    return "Message is too long (max 2000 characters).";
  }

  return null;
}
