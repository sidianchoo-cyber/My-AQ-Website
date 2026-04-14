import { NextResponse } from "next/server";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { createBill } from "@/lib/billplz";

export async function POST(request: Request) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 500 }
    );
  }

  let body: { invoiceId?: string };
  try {
    body = (await request.json()) as { invoiceId?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const invoiceId = body.invoiceId;
  if (!invoiceId) {
    return NextResponse.json({ error: "Missing invoiceId" }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  // Load invoice and verify ownership via RLS (customer can only read own rows)
  const { data: invoice, error } = await supabase
    .from("invoices")
    .select("*")
    .eq("id", invoiceId)
    .maybeSingle();
  if (error || !invoice) {
    return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
  }
  if (invoice.status === "paid" || invoice.status === "cancelled") {
    return NextResponse.json(
      { error: "Invoice already finalised" },
      { status: 400 }
    );
  }

  // Get profile name
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  try {
    const bill = await createBill({
      name: profile?.full_name || user.email!.split("@")[0],
      email: user.email!,
      amountCents: invoice.amount_cents,
      description: invoice.description ?? `Invoice ${invoice.id.slice(0, 8)}`,
      reference1Label: "Invoice",
      reference1: invoice.id,
      callbackUrl: `${siteUrl}/api/billplz/webhook`,
      redirectUrl: `${siteUrl}/en/portal/invoices/${invoice.id}`,
    });

    // Persist the bill id so we can match the webhook later
    const admin = createServiceClient();
    await admin
      .from("invoices")
      .update({ billplz_bill_id: bill.id, status: "sent" })
      .eq("id", invoice.id);

    return NextResponse.json({ url: bill.url });
  } catch (err) {
    console.error("[billplz/create]", err);
    return NextResponse.json(
      { error: "Could not create bill" },
      { status: 500 }
    );
  }
}
