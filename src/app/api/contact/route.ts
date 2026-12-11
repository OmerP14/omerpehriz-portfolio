import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const NEEDS = ["corporate", "cms", "panel", "mobile", "ai"] as const;

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  business: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().default(""),
  message: z.string().trim().min(10).max(5000),
  needs: z.array(z.enum(NEEDS)).max(NEEDS.length).optional().default([]),
  website: z.string().optional().default(""),
});

const MAX_BODY_BYTES = 16_000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/** Best-effort per-IP limit; resets when the server instance restarts. */
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

/** Only accept posts from this site's own pages. */
function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 150);

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "too_large" }, { status: 413 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  let data: z.infer<typeof schema>;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) return NextResponse.json({ error: "too_large" }, { status: 413 });
    data = schema.parse(JSON.parse(raw));
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field; pretend success and drop it.
  if (data.website) return NextResponse.json({ success: true });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey || !to) {
    // No mail provider configured: tell the client to fall back to a mail draft.
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Ad", data.name],
    ["İşletme", data.business],
    ["E-posta", data.email],
    ["Telefon", data.phone],
    ["İhtiyaç", data.needs.join(", ")],
  ];
  const html = `<table>${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escape(v)}</td></tr>`)
    .join("")}</table><p>${escape(data.message).replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Teklif Formu <onboarding@resend.dev>",
      to: [to],
      reply_to: data.email,
      subject: `Teklif talebi: ${oneLine(data.business || data.name)}`,
      html,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "send_failed" }, { status: 503 });
  }
  return NextResponse.json({ success: true });
}
