import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Payload = {
  name: string;
  email: string;
  eventType: string;
  eventDate?: string;
  message: string;
};

function isValid(p: Partial<Payload>): p is Payload {
  if (!p.name || p.name.trim().length < 2) return false;
  if (!p.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email)) return false;
  if (!p.eventType) return false;
  if (!p.message || p.message.trim().length < 10) return false;
  return true;
}

export async function POST(request: Request) {
  let payload: Partial<Payload>;
  try {
    payload = (await request.json()) as Partial<Payload>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!isValid(payload)) {
    return NextResponse.json(
      { error: "Please complete all required fields." },
      { status: 422 },
    );
  }

  // In production: forward to email provider (Resend / Postmark / Mailgun)
  // or persist to a CRM. For now we log and acknowledge.
  console.log("[contact] new inquiry", {
    ...payload,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
