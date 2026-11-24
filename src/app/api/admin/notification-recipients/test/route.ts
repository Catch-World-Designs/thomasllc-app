import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/api";
import { sendAdminNotification } from "@/lib/email";

const schema = z.object({ email: z.string().email().max(180) });

export async function POST(request: NextRequest) {
  const auth = await requireAdmin(true);
  if (auth.response) return auth.response;
  try {
    const input = schema.parse(await request.json());
    const result = await sendAdminNotification({
      type: "contact",
      recipients: [input.email.trim().toLowerCase()],
      subject: "Website email notification test",
      fields: {
        Status: "Email notifications are connected.",
        Recipient: input.email,
        RequestedBy: auth.session?.email,
      },
    });
    if (!result.sent) {
      return NextResponse.json({ error: result.reason || "Test email could not be sent." }, { status: 503 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
    }
    return NextResponse.json({ error: "Test email could not be sent." }, { status: 500 });
  }
}
