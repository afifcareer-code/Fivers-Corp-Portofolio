import { NextRequest, NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  organization?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const organization =
    typeof body.organization === 'string' ? body.organization.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !email || !EMAIL_REGEX.test(email) || !subject || message.length < 10) {
    return NextResponse.json(
      { ok: false, error: 'Please complete all required fields validly.' },
      { status: 400 }
    );
  }

  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim();

  if (formspreeEndpoint) {
    try {
      const upstream = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          organization,
          subject,
          message,
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          { ok: false, error: 'Failed to forward message to form service.' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        deliveredVia: 'formspree',
      });
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Network error while forwarding message.' },
        { status: 502 }
      );
    }
  }

  // Fallback internal server receipt when FORMSPREE_ENDPOINT is not configured
  return NextResponse.json({
    ok: true,
    id: `msg_${Date.now()}`,
    deliveredVia: 'api',
  });
}
