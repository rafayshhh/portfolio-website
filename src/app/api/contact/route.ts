import { NextResponse } from "next/server";
import { Resend } from "resend";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

const ipHits = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    ipHits.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipHits.set(ip, recent);

  // Prevent unbounded memory growth across long-lived instances
  if (ipHits.size > 1000) {
    for (const [key, timestamps] of ipHits.entries()) {
      const valid = timestamps.filter((ts) => ts > windowStart);
      if (valid.length === 0) ipHits.delete(key);
      else ipHits.set(key, valid);
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

function stripHeaderControls(value: string): string {
  return value.replace(/[\r\n\0]/g, " ").trim();
}

export async function POST(request: Request) {
  try {
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const declaredLength = Number(contentLengthHeader);
      if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
        return NextResponse.json(
          { error: "Request payload is too large." },
          { status: 413 }
        );
      }
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload is too large." },
        { status: 413 }
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Malformed JSON request." },
        { status: 400 }
      );
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const body = parsed as Record<string, unknown>;
    const rawHoneypot = body.honeypot;
    if (typeof rawHoneypot === "string" && rawHoneypot.trim().length > 0) {
      // Honeypot anti-spam trap: silently accept bot submissions
      return NextResponse.json(
        { success: true, message: "Message received." },
        { status: 200 }
      );
    }

    const ip = getClientIp(request);
    const rateCheck = checkRateLimit(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes before trying again." },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSec) },
        }
      );
    }

    if (
      typeof body.name !== "string" ||
      typeof body.email !== "string" ||
      typeof body.message !== "string" ||
      (body.subject !== undefined && typeof body.subject !== "string")
    ) {
      return NextResponse.json(
        { error: "All contact fields must be valid text values." },
        { status: 400 }
      );
    }

    const name = stripHeaderControls(body.name);
    const email = stripHeaderControls(body.email);
    const subject = stripHeaderControls(body.subject ?? "");
    const message = body.message.trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    if (name.length > 100 || email.length > 254 || subject.length > 150 || message.length > 5000) {
      return NextResponse.json(
        { error: "One or more fields exceed the maximum allowed length." },
        { status: 400 }
      );
    }

    if (message.length < 5) {
      return NextResponse.json(
        { error: "Please enter a message of at least 5 characters." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim().replace(/^["']|["']$/g, "");
    const recipientEmail = (process.env.CONTACT_RECEIVER_EMAIL || "rafay.shhh@gmail.com")
      .trim()
      .replace(/^["']|["']$/g, "");
    const fromEmail = (process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>")
      .trim()
      .replace(/^["']|["']$/g, "");

    const isConfigured = Boolean(apiKey && apiKey !== "re_your_api_key_here");

    if (!isConfigured) {
      if (process.env.NODE_ENV === "production") {
        console.error("Contact API misconfiguration: RESEND_API_KEY is missing in production.");
        return NextResponse.json(
          { error: "Contact service is temporarily unavailable. Please email directly." },
          { status: 503 }
        );
      }

      console.warn("RESEND_API_KEY is not configured; simulating contact delivery in development mode.");
      return NextResponse.json(
        {
          success: true,
          message: "Message received! (Dev mode: RESEND_API_KEY not configured)",
          simulated: true,
        },
        { status: 200 }
      );
    }

    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [recipientEmail],
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subject || `New message from ${name}`}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0b0b0e; color: #f4f4f5; border: 1px solid #272733; border-radius: 12px;">
          <h2 style="color: #ef4444; margin-top: 0; border-bottom: 1px solid #272733; padding-bottom: 12px;">New Contact Message from RafayShhh Portfolio</h2>
          <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject || "General Inquiry")}</p>
          <div style="background: #14141a; padding: 16px; border-radius: 8px; border-left: 3px solid #ef4444; margin: 20px 0;">
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
          </div>
          <p style="color: #71717a; font-size: 12px; margin-bottom: 0;">Sent via rafayshhh.site contact form</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend email dispatch failed:", error.name || "ResendError");
      return NextResponse.json(
        { error: "Unable to send your message right now. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully!",
      id: data?.id,
    });
  } catch {
    console.error("Contact route unexpected error.");
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your request." },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
