import "server-only";
import { setting } from "./db";
import { siteName, primaryPhoneDisplay } from "@/lib/site";

const from = () => process.env.CONTACT_FROM || "Team Edlick Website <noreply@teamedlick.co.za>";
export const emailReady = () => Boolean(process.env.RESEND_API_KEY);
export function notifyAddress() {
  let saved: string | undefined;
  try { saved = setting("notify_email"); } catch { /* storage unavailable: use the default */ }
  return saved || process.env.CONTACT_TO || "mredlick29@gmail.com";
}

/** Plain text only, so nothing a visitor types can become markup. Returns whether the provider accepted it. */
export async function sendEmail(to: string, subject: string, text: string, replyTo?: string): Promise<boolean> {
  if (!emailReady()) return false;
  try {
    const response = await fetch(process.env.RESEND_URL || "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: from(), to: [to], subject: subject.replace(/\s+/g, " ").slice(0, 180), text, ...(replyTo && { reply_to: replyTo }) }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error("Email provider refused a message, status", response.status);
    return response.ok;
  } catch (error) {
    console.error("Email could not be sent:", error instanceof Error ? error.name : "unknown error");
    return false;
  }
}

export const signature = `${siteName}\n${primaryPhoneDisplay}\nhttps://teamedlick.co.za`;
