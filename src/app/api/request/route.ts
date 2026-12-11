import { NextResponse } from "next/server";
import { getCommerce } from "@/lib/commerce";
import { BASKET_PIECES } from "@/content/basket";


type Payload = Record<string, string>;

/**
 * Made-to-order requests.
 *
 * Phase 1: validated here and forwarded to REQUEST_WEBHOOK_URL (Formspark,
 * Resend, a Google Apps Script, a Slack hook — anything that takes JSON).
 * With no webhook set it logs, so the form works in development untouched.
 *
 * Phase 2: swap the forward for a Shopify Admin API draft order. The payload
 * shape already carries everything a draft order needs.
 */
export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  // Honeypot: silently accept so the bot learns nothing.
  if (body.company) return NextResponse.json({ ok: true });

  const required = ["piece", "size", "name", "email"];
  const missing = required.filter((field) => !body[field]?.trim());
  if (missing.length) {
    return NextResponse.json(
      { error: `Missing: ${missing.join(", ")}.` },
      { status: 422 },
    );
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email)) {
    return NextResponse.json({ error: "That email address looks wrong." }, { status: 422 });
  }

  const basketPiece = BASKET_PIECES.find((p) => p.label === body.piece);
  if (!basketPiece) {
    return NextResponse.json({ error: "Unknown piece." }, { status: 422 });
  }
  const product = basketPiece.handle ? await getCommerce().getProduct(basketPiece.handle) : null;

  const submission = {
    receivedAt: new Date().toISOString(),
    piece: {
      handle: basketPiece.handle ?? null,
      title: basketPiece.label,
      leadTime: product?.leadTime ?? null,
    },
    colourway: body.colourway ?? null,
    size: body.size,
    customer: {
      name: body.name,
      email: body.email,
    },
    notes: body.notes || null,
  };

  const webhook = process.env.REQUEST_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    });
    if (!res.ok) {
      console.error("Request webhook failed", res.status, await res.text());
      return NextResponse.json(
        { error: "We could not deliver that request." },
        { status: 502 },
      );
    }
  } else {
    console.info("[ayu] made-to-order request", JSON.stringify(submission, null, 2));
  }

  return NextResponse.json({ ok: true });
}
