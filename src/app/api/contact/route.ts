import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { site } from "@/lib/site";

export const runtime = "nodejs";

/* ---------------- helpers ---------------- */

const escapeHtml = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Trims, collapses control characters and caps length. Header-safe (no line breaks) unless multiline. */
const clean = (v: unknown, max: number, multiline = false) => {
    if (typeof v !== "string") return "";
    let s = v.trim().slice(0, max);
    s = multiline ? s.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "") : s.replace(/[\u0000-\u001F\u007F]/g, " ");
    return s;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+\-\s()]{8,20}$/;

/* Simple in-memory rate limit: 5 submissions / 10 min per IP (per server instance). */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) hits.clear();
    return recent.length > MAX_PER_WINDOW;
}

function emailShell(inner: string) {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;background:#f5efe5;">
<div style="max-width:600px;margin:0 auto;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;background:#ffffff;color:#0b3944;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
<div style="background:#0b3944;padding:28px;text-align:center;"><h1 style="color:#c8a480;margin:0;font-size:24px;letter-spacing:0.05em;">Wallnut Storeys</h1></div>
<div style="padding:36px;">${inner}</div>
<div style="background:#f3f4f6;padding:18px;text-align:center;font-size:12px;color:#6b7280;">&copy; ${new Date().getFullYear()} Wallnut Storeys · <a href="${site.url}" style="color:#6b7280;">wallnutstoreys.com</a></div>
</div></body></html>`;
}

const row = (label: string, value: string) =>
    `<div style="margin-bottom:20px;"><div style="font-size:10px;text-transform:uppercase;letter-spacing:0.1em;font-weight:bold;color:#b0855f;margin-bottom:4px;">${label}</div><div style="font-size:16px;color:#0b3944;white-space:pre-wrap;">${value}</div></div>`;

/* ---------------- handler ---------------- */

export async function POST(req: Request) {
    let body: Record<string, unknown>;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
    }

    // Honeypot: bots fill hidden fields. Pretend success, send nothing.
    if (clean(body.company, 200)) {
        return NextResponse.json({ success: true }, { status: 200 });
    }

    const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
    if (rateLimited(ip)) {
        return NextResponse.json({ success: false, error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
    }

    const name = clean(body.name, 100);
    const email = clean(body.email, 150).toLowerCase();
    const phone = clean(body.phone, 20);
    const spaceType = clean(body.spaceType, 50) || "Not specified";
    const city = clean(body.city, 50) || "Not specified";
    const message = clean(body.message, 2000, true);
    const source = clean(body.source, 120) || "Website";

    if (name.length < 2) return NextResponse.json({ success: false, error: "Please enter your name." }, { status: 400 });
    if (!EMAIL_RE.test(email)) return NextResponse.json({ success: false, error: "Please enter a valid email." }, { status: 400 });
    if (!PHONE_RE.test(phone)) return NextResponse.json({ success: false, error: "Please enter a valid phone number." }, { status: 400 });

    const port = Number(process.env.SMTP_PORT || 465);
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465, // SSL on 465, STARTTLS on 587
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });

    const h = {
        name: escapeHtml(name),
        email: escapeHtml(email),
        phone: escapeHtml(phone),
        spaceType: escapeHtml(spaceType),
        city: escapeHtml(city),
        message: escapeHtml(message || "No additional details provided."),
        source: escapeHtml(source),
    };

    // 1) Lead notification to the studio. If this fails, the enquiry failed.
    try {
        await transporter.sendMail({
            from: `"Wallnut Storeys Website" <${process.env.SMTP_USER}>`,
            to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
            replyTo: email,
            subject: `New Lead: ${name} · ${spaceType} · ${city}`,
            text: `New Project Inquiry\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nType of space: ${spaceType}\nCity: ${city}\nSource: ${source}\n\n${message || "No additional details provided."}`,
            html: emailShell(
                `<h2 style="font-size:20px;margin:0 0 28px;border-bottom:2px solid #c8a480;padding-bottom:10px;display:inline-block;">New Project Inquiry</h2>
${row("Client Name", h.name)}${row("Phone", h.phone)}${row("Email", h.email)}${row("Type of Space", h.spaceType)}${row("City", h.city)}${row("Details", h.message)}${row("Source", h.source)}`
            ),
        });
    } catch (error) {
        console.error("Lead email failed:", error);
        return NextResponse.json({ success: false, error: "We couldn't send your enquiry. Please try again or email us directly." }, { status: 500 });
    }

    // 2) Confirmation to the visitor. A failure here must not fail the request.
    try {
        await transporter.sendMail({
            from: `"Wallnut Storeys" <${process.env.SMTP_USER}>`,
            to: email,
            replyTo: process.env.CONTACT_EMAIL || site.email,
            subject: "Thank you for contacting Wallnut Storeys",
            text: `Hi ${name}, thank you for contacting Wallnut Storeys. We have received your enquiry and our team will get back to you within 24 to 48 hours.`,
            html: emailShell(
                `<h2 style="margin:0 0 16px;">Thank you, ${h.name}.</h2>
<p style="font-size:16px;line-height:1.6;">We've received your enquiry and we're looking forward to learning more about your space.</p>
<p style="font-size:16px;line-height:1.6;"><strong>Our team will contact you within 24 to 48 hours</strong> to understand your requirements and set up a consultation.</p>
<p style="margin-top:28px;font-style:italic;color:#b0855f;">Every space tells a story. Let's make yours beautiful.</p>`
            ),
        });
    } catch (error) {
        console.error("Confirmation email failed:", error);
    }

    return NextResponse.json({ success: true }, { status: 200 });
}
