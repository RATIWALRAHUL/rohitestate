export interface LeadNotificationData {
  name: string;
  phone: string;
  node?: string;
  project?: string;
  visitDate?: string;
  message?: string;
}

export interface WhatsAppNotifyResult {
  configured: boolean;
  adminSent: boolean;
  userSent: boolean;
}

export function isWhatsAppConfigured(): boolean {
  return Boolean(
    process.env.WHATSAPP_PHONE_NUMBER_ID && process.env.WHATSAPP_ACCESS_TOKEN
  );
}

/**
 * Normalizes Indian phone numbers to WhatsApp Cloud API format (digits only, e.g. 919876543210).
 */
export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `91${digits.slice(1)}`;
  return digits;
}

async function sendWhatsAppText(to: string, body: string): Promise<boolean> {
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  if (!phoneId || !token || !to) return false;

  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to,
        type: "text",
        text: { preview_url: false, body },
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error(`[WhatsApp send to ${to}] failed (${res.status}):`, errText);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`[WhatsApp send to ${to}] error:`, err);
    return false;
  }
}

/**
 * Sends BOTH:
 * 1) Instant lead alert to Rohit (admin)
 * 2) Warm confirmation message to the buyer (user)
 */
export async function notifyLeadOnWhatsApp(
  lead: LeadNotificationData
): Promise<WhatsAppNotifyResult> {
  if (!isWhatsAppConfigured()) {
    return { configured: false, adminSent: false, userSent: false };
  }

  const adminPhone = normalizeIndianPhone(
    process.env.WHATSAPP_ADMIN_PHONE || "917424845316"
  );
  const userPhone = normalizeIndianPhone(lead.phone);

  const adminMessage = [
    `New Plot Inquiry — PlotInNaviMumbai.com`,
    ``,
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Preferred Node: ${lead.node || "Any node"}`,
    `Project: ${lead.project || "General Guidance"}`,
    lead.visitDate ? `Visit Date: ${lead.visitDate}` : null,
    lead.message ? `Notes: ${lead.message}` : null,
    ``,
    `View in Admin: ${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/admin/leads`,
  ]
    .filter(Boolean)
    .join("\n");

  const userMessage = [
    `Hi ${lead.name},`,
    ``,
    `Thank you for reaching out to PlotInNaviMumbai.com! We have received your inquiry${
      lead.project && !lead.project.startsWith("Not sure") ? ` for *${lead.project}*` : ""
    }${lead.node && lead.node !== "Any node" ? ` (${lead.node})` : ""}.`,
    lead.visitDate ? `Preferred visit date: ${lead.visitDate}` : null,
    ``,
    `Rohit Kumawat will contact you shortly with verified details and honest guidance — no pressure.`,
    ``,
    `Direct Call: +91 74248 45316`,
    `Office: Centre Point, Phalaspe Phata, Panvel`,
  ]
    .filter(Boolean)
    .join("\n");

  const [adminResult, userResult] = await Promise.allSettled([
    sendWhatsAppText(adminPhone, adminMessage),
    sendWhatsAppText(userPhone, userMessage),
  ]);

  return {
    configured: true,
    adminSent: adminResult.status === "fulfilled" && adminResult.value,
    userSent: userResult.status === "fulfilled" && userResult.value,
  };
}
