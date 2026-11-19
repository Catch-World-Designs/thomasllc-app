import { prisma } from "@/lib/prisma";

export type NotificationType = "contact" | "investor" | "property";

type Notification = {
  type: NotificationType;
  subject: string;
  replyTo?: string;
  recipients?: string[];
  fields: Record<string, string | null | undefined>;
};

function environmentRecipients() {
  return (process.env.ADMIN_NOTIFICATION_EMAIL || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function sendEmail({
  to,
  subject,
  html,
  replyTo,
}: {
  to: string[];
  subject: string;
  html: string;
  replyTo?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from || !to.length) {
    return { sent: false, reason: "Email service is not configured." };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: replyTo,
        subject,
        html,
      }),
    });
    if (!response.ok) {
      const details = await response.text();
      console.error("Resend email failed", response.status, details.slice(0, 500));
      return { sent: false, reason: `Email provider returned ${response.status}.` };
    }
    const result = (await response.json()) as { id?: string };
    return { sent: true, id: result.id };
  } catch (error) {
    console.error("Email request failed", error);
    return { sent: false, reason: "Email provider could not be reached." };
  }
}

export async function sendVerificationEmail({
  name,
  email,
  token,
}: {
  name: string;
  email: string;
  token: string;
}) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const verificationUrl = `${baseUrl.replace(/\/$/, "")}/api/admin/verify-email?token=${encodeURIComponent(token)}`;
  return sendEmail({
    to: [email],
    subject: "Verify your Thomas Everette Jr. administrator email",
    html: `
      <div style="margin:0;padding:32px;background:#f5efe4;font-family:Arial,sans-serif">
        <div style="max-width:640px;margin:0 auto;overflow:hidden;border:1px solid #e0d4bf;background:#fff">
          <div style="padding:28px 30px;background:linear-gradient(135deg,#03140e,#087a55);color:#fff">
            <div style="margin-bottom:8px;color:#ffc45f;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Thomas Everette Jr., LLC</div>
            <h1 style="margin:0;font-family:Georgia,serif;font-size:30px;font-weight:400">Verify your email address</h1>
          </div>
          <div style="padding:28px 30px;color:#21352b">
            <p style="margin:0 0 16px">Hello ${escapeHtml(name)},</p>
            <p style="margin:0 0 22px;line-height:1.65">Confirm that <strong>${escapeHtml(email)}</strong> belongs to you. After verification, an existing administrator must approve your dashboard access.</p>
            <a href="${escapeHtml(verificationUrl)}" style="display:inline-block;padding:14px 22px;border-radius:7px;color:#fff;background:#087a55;font-weight:700;text-decoration:none">Verify Email</a>
            <p style="margin:22px 0 0;color:#718078;font-size:12px;line-height:1.55">This link expires in 24 hours. If you did not request this account, you can ignore this email.</p>
          </div>
        </div>
      </div>`,
  });
}

export async function getNotificationRecipients(type?: NotificationType) {
  try {
    const recipients = await prisma.notificationRecipient.findMany({
      orderBy: { createdAt: "asc" },
    });

    const filtered = recipients
      .filter((recipient) => {
        if (!recipient.active) return false;
        if (!type) return true;
        if (type === "contact") return recipient.contactEnabled;
        if (type === "investor") return recipient.investorEnabled;
        return recipient.propertyEnabled;
      })
      .map((recipient) => recipient.email);
    return recipients.length ? [...new Set(filtered)] : environmentRecipients();
  } catch (error) {
    console.error("Notification recipients could not be loaded", error);
    return environmentRecipients();
  }
}

export async function sendAdminNotification({ type, subject, replyTo, recipients, fields }: Notification) {
  const to = recipients?.length ? recipients : await getNotificationRecipients(type);
  if (!to.length) return { sent: false, reason: "Notification recipients are not configured." };

  const rows = Object.entries(fields)
    .filter(([, value]) => value)
    .map(
      ([key, value]) =>
        `<tr><td style="width:34%;padding:12px;border-bottom:1px solid #e8dfcf;color:#526158;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase">${escapeHtml(key)}</td><td style="padding:12px;border-bottom:1px solid #e8dfcf;color:#102219;font-size:14px;white-space:pre-wrap">${escapeHtml(String(value))}</td></tr>`,
    )
    .join("");

  return sendEmail({
    to,
    replyTo,
    subject,
    html: `
          <div style="margin:0;padding:32px;background:#f5efe4;font-family:Arial,sans-serif">
            <div style="max-width:720px;margin:0 auto;overflow:hidden;border:1px solid #e0d4bf;background:#fff">
              <div style="padding:26px 30px;background:linear-gradient(135deg,#03140e,#087a55);color:#fff">
                <div style="margin-bottom:8px;color:#ffc45f;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Thomas Everette Jr., LLC</div>
                <h1 style="margin:0;font-family:Georgia,serif;font-size:28px;font-weight:400">${escapeHtml(subject)}</h1>
              </div>
              <div style="padding:22px 30px 30px">
                <p style="margin:0 0 18px;color:#526158;font-size:14px">A new website form submission has been saved to the administration dashboard.</p>
                <table style="width:100%;border-collapse:collapse">${rows}</table>
                <p style="margin:22px 0 0;color:#7b877f;font-size:12px">Reply to this email to contact the submitter directly.</p>
              </div>
            </div>
          </div>`,
  });
}
