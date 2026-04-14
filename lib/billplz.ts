import crypto from "node:crypto";

const SANDBOX_URL = "https://www.billplz-sandbox.com/api/v3";
const PRODUCTION_URL = "https://www.billplz.com/api/v3";

function baseUrl() {
  return process.env.BILLPLZ_SANDBOX === "false"
    ? PRODUCTION_URL
    : SANDBOX_URL;
}

function authHeader() {
  const key = process.env.BILLPLZ_API_KEY ?? "";
  const token = Buffer.from(`${key}:`).toString("base64");
  return `Basic ${token}`;
}

export interface CreateBillInput {
  name: string;
  email: string;
  amountCents: number;
  description: string;
  reference1Label?: string;
  reference1?: string;
  callbackUrl: string;
  redirectUrl: string;
}

export interface BillplzBill {
  id: string;
  url: string;
  paid: boolean;
  state: string;
  amount: number;
  paid_amount: number;
  paid_at: string | null;
  email: string;
  name: string;
  reference_1_label?: string;
  reference_1?: string;
}

export async function createBill(input: CreateBillInput): Promise<BillplzBill> {
  const params = new URLSearchParams();
  params.set("collection_id", process.env.BILLPLZ_COLLECTION_ID ?? "");
  params.set("email", input.email);
  params.set("name", input.name);
  params.set("amount", String(input.amountCents));
  params.set("description", input.description);
  params.set("callback_url", input.callbackUrl);
  params.set("redirect_url", input.redirectUrl);
  if (input.reference1Label) {
    params.set("reference_1_label", input.reference1Label);
  }
  if (input.reference1) {
    params.set("reference_1", input.reference1);
  }

  const res = await fetch(`${baseUrl()}/bills`, {
    method: "POST",
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Billplz createBill failed (${res.status}): ${body}`);
  }

  return (await res.json()) as BillplzBill;
}

/**
 * Verify Billplz webhook signature.
 * Billplz sends an `x_signature` field in the POST body; it's the HMAC-SHA256
 * of the sorted "key|value" pairs (excluding x_signature itself) joined by "|".
 * See https://www.billplz.com/api#x-signature
 */
export function verifyWebhookSignature(
  fields: Record<string, string>,
  receivedSignature: string,
  key = process.env.BILLPLZ_X_SIGNATURE_KEY ?? ""
): boolean {
  if (!key) return false;

  const source = Object.entries(fields)
    .filter(([k]) => k !== "x_signature")
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}${v}`)
    .join("|");

  const expected = crypto
    .createHmac("sha256", key)
    .update(source)
    .digest("hex");

  try {
    return crypto.timingSafeEqual(
      Buffer.from(expected, "hex"),
      Buffer.from(receivedSignature, "hex")
    );
  } catch {
    return false;
  }
}
