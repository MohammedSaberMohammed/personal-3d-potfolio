import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/contact — Contact form submission handler.
 * Rate limiting (3/IP/hour), honeypot spam protection, input validation.
 * Per contracts/api-contact.md.
 */

// In-memory rate limit store (resets on cold start — acceptable for portfolio traffic)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function checkRateLimit(ip: string): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }

  if (entry.count >= RATE_LIMIT) {
    return { allowed: false, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
  }

  entry.count++;
  return { allowed: true, retryAfter: 0 };
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message, _honeypot } = body;

    // Honeypot check — silently accept to not alert bots
    if (_honeypot) {
      return NextResponse.json({ success: true, message: 'Message sent successfully' });
    }

    // Rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const { allowed, retryAfter } = checkRateLimit(ip);
    if (!allowed) {
      return NextResponse.json(
        { success: false, message: 'Too many submissions. Please try again later.', retryAfter },
        { status: 429, headers: { 'Retry-After': String(retryAfter) } }
      );
    }

    // Validation
    const errors: { field: string; message: string }[] = [];
    if (!name || typeof name !== 'string' || name.trim().length === 0 || name.length > 100) {
      errors.push({ field: 'name', message: 'Name is required (1-100 characters)' });
    }
    if (!email || typeof email !== 'string' || !validateEmail(email)) {
      errors.push({ field: 'email', message: 'A valid email address is required' });
    }
    if (
      !message ||
      typeof message !== 'string' ||
      message.trim().length === 0 ||
      message.length > 2000
    ) {
      errors.push({ field: 'message', message: 'Message is required (1-2000 characters)' });
    }

    if (errors.length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    // Send email via Resend (if API key configured)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && resendKey !== 're_xxxxxxxxxxxxxxxxxxxxx') {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: 'mohammedsaber43@gmail.com',
          subject: `Portfolio Contact: ${name.trim()}`,
          text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            success: false,
            errors: [{ field: 'form', message: 'Failed to send message. Please try again.' }],
          },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully' });
  } catch {
    return NextResponse.json(
      { success: false, errors: [{ field: 'form', message: 'An unexpected error occurred.' }] },
      { status: 500 }
    );
  }
}
