import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { contactSchema } from '@/lib/contact-schema';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const payload: unknown = await request.json();
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success)
      return NextResponse.json(
        { success: false, error: 'Invalid form data' },
        { status: 400 },
      );
    const { name, email, phone, message } = parsed.data;
    const { MAIL_HOST, MAIL_PORT, MAIL_USER, MAIL_PASS, MAIL_TO } = process.env;
    if (!MAIL_HOST || !MAIL_PORT || !MAIL_USER || !MAIL_PASS || !MAIL_TO) {
      return NextResponse.json(
        { success: false, error: 'Email service is not configured' },
        { status: 503 },
      );
    }
    const transporter = nodemailer.createTransport({
      host: MAIL_HOST,
      port: Number(MAIL_PORT),
      secure: Number(MAIL_PORT) === 465,
      auth: { user: MAIL_USER, pass: MAIL_PASS },
    });
    await transporter.sendMail({
      from: `"Maddworld Contact" <${MAIL_USER}>`,
      to: MAIL_TO,
      replyTo: email,
      subject: `New Inquiry from ${name} - Maddworld Website`,
      html: `<table style="border-collapse:collapse;font-family:Arial,sans-serif;max-width:640px;width:100%"><caption style="padding:24px;background:#0A0A0A;color:#fff;font-size:22px;font-weight:700;text-align:left">New Maddworld enquiry</caption><tbody><tr><td style="padding:12px;border-bottom:1px solid #ddd;font-weight:700">Name</td><td style="padding:12px;border-bottom:1px solid #ddd">${escapeHtml(name)}</td></tr><tr><td style="padding:12px;border-bottom:1px solid #ddd;font-weight:700">Email</td><td style="padding:12px;border-bottom:1px solid #ddd">${escapeHtml(email)}</td></tr>${phone ? `<tr><td style="padding:12px;border-bottom:1px solid #ddd;font-weight:700">Phone</td><td style="padding:12px;border-bottom:1px solid #ddd">${escapeHtml(phone)}</td></tr>` : ''}<tr><td style="padding:12px;border-bottom:1px solid #ddd;font-weight:700;vertical-align:top">Message</td><td style="padding:12px;border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(message)}</td></tr><tr><td style="padding:12px;color:#666" colspan="2">Received ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</td></tr></tbody></table>`,
    });
    // TODO: Add Vercel KV/Upstash rate limiting before public launch.
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { success: false, error: 'Could not send message' },
      { status: 500 },
    );
  }
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>'"]/g,
    (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[
        character
      ] ?? character,
  );
}
