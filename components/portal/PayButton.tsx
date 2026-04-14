"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { CreditCard } from "lucide-react";

export default function PayButton({ invoiceId }: { invoiceId: string }) {
  const t = useTranslations("portal.invoice");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function pay() {
    setError(null);
    startTransition(async () => {
      try {
        const res = await fetch("/api/billplz/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ invoiceId }),
        });
        const data = await res.json();
        if (!res.ok || !data.url) {
          setError(data.error ?? "Could not start payment");
          return;
        }
        window.location.href = data.url;
      } catch {
        setError("Network error. Please try again.");
      }
    });
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <button
        type="button"
        onClick={pay}
        disabled={isPending}
        className="btn-accent disabled:cursor-not-allowed disabled:opacity-70"
      >
        <CreditCard size={16} />
        {isPending ? t("payProcessing") : t("payNow")}
      </button>
      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
