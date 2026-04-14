import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { verifyWebhookSignature } from "@/lib/billplz";

/**
 * Billplz sends an application/x-www-form-urlencoded POST with fields
 * including `id`, `paid`, `paid_at`, and `x_signature`.
 * Docs: https://www.billplz.com/api#callback-url
 */
export async function POST(request: Request) {
  const raw = await request.text();
  const parsed = new URLSearchParams(raw);
  const fields: Record<string, string> = {};
  parsed.forEach((v, k) => {
    fields[k] = v;
  });

  const signature = fields.x_signature;
  if (!signature || !verifyWebhookSignature(fields, signature)) {
    return NextResponse.json(
      { error: "Invalid signature" },
      { status: 400 }
    );
  }

  const billId = fields.id;
  const paid = fields.paid === "true";
  const paidAt = fields.paid_at || null;

  if (!billId) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 500 }
    );
  }

  const admin = createServiceClient();
  const { error } = await admin
    .from("invoices")
    .update({
      status: paid ? "paid" : "sent",
      billplz_paid_at: paid ? paidAt : null,
    })
    .eq("billplz_bill_id", billId);

  if (error) {
    console.error("[billplz/webhook] update error", error);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
