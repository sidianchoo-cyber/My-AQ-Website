"use server";

import { createServiceClient } from "@/lib/supabase/server";

export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  message: string;
  language: string;
}

export type ContactResult =
  | { ok: true }
  | { ok: false; error: string };

export async function submitContactEnquiry(
  input: ContactInput
): Promise<ContactResult> {
  const name = input.name.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();

  if (!name || !email || !message) {
    return { ok: false, error: "Missing required fields" };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Invalid email address" };
  }

  if (name.length > 200 || email.length > 200 || phone.length > 50) {
    return { ok: false, error: "Input too long" };
  }

  if (message.length > 5000) {
    return { ok: false, error: "Message is too long" };
  }

  // If Supabase isn't configured yet, fail gracefully so the rest of the
  // site still works in a dev environment.
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.warn(
      "[contact] Supabase env vars missing; enquiry not persisted.",
      { name, email }
    );
    return { ok: false, error: "Contact service is not configured yet." };
  }

  try {
    const supabase = createServiceClient();
    const { error } = await supabase.from("contact_enquiries").insert({
      name,
      email,
      phone,
      message,
      language: input.language,
    });

    if (error) {
      console.error("[contact] insert error", error);
      return { ok: false, error: "Could not save enquiry" };
    }

    return { ok: true };
  } catch (err) {
    console.error("[contact] unexpected", err);
    return { ok: false, error: "Unexpected error" };
  }
}
