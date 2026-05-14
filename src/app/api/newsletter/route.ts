import { NextResponse } from 'next/server';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const subscribers = new Set<string>();

export async function POST(req: Request) {
  let body: { email?: string };
  try {
    body = (await req.json()) as { email?: string };
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON body' },
      { status: 400 }
    );
  }

  const email = (body.email || '').trim().toLowerCase();
  if (!emailRe.test(email)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid email address.' },
      { status: 422 }
    );
  }

  subscribers.add(email);
  return NextResponse.json({
    ok: true,
    message: 'You are subscribed. Look out for our quarterly research digest.',
  });
}

export async function GET() {
  return NextResponse.json({ ok: true, total: subscribers.size });
}
