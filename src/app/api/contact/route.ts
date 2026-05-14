import { NextResponse } from 'next/server';

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  organization?: string;
  interest?: string;
  message?: string;
};

// Lightweight RFC-5322-ish email validator (good enough for forms).
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// In-memory log so the route is fully self-contained (replace with email
// provider / DB in production).
const inbox: Array<ContactPayload & { receivedAt: string }> = [];

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON body' },
      { status: 400 }
    );
  }

  const errors: Record<string, string> = {};
  if (!body.name || body.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!body.email || !emailRe.test(body.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!body.message || body.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const entry = { ...body, receivedAt: new Date().toISOString() };
  inbox.push(entry);

  // Keep memory bounded
  if (inbox.length > 200) inbox.shift();

  return NextResponse.json({
    ok: true,
    message:
      'Thank you. Our team will reach out within one business day.',
    ticketId: `ASD-${Date.now().toString(36).toUpperCase()}`,
  });
}

export async function GET() {
  // Diagnostic only — total count, never the messages themselves.
  return NextResponse.json({ ok: true, total: inbox.length });
}
