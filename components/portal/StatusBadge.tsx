"use client";

import { useTranslations } from "next-intl";
import clsx from "clsx";
import type { JobStatus, InvoiceStatus } from "@/lib/db-types";

const JOB_STYLES: Record<JobStatus, string> = {
  scheduled: "bg-blue-50 text-blue-700 border-blue-200",
  in_progress: "bg-amber-50 text-amber-700 border-amber-200",
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-slate-100 text-slate-600 border-slate-200",
};

const INVOICE_STYLES: Record<InvoiceStatus, string> = {
  draft: "bg-slate-100 text-slate-600 border-slate-200",
  sent: "bg-amber-50 text-amber-700 border-amber-200",
  paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-slate-100 text-slate-600 border-slate-200",
};

export default function StatusBadge({
  status,
  kind = "job",
}: {
  status: JobStatus | InvoiceStatus;
  kind?: "job" | "invoice";
}) {
  const t = useTranslations(
    kind === "job" ? "portal.statuses" : "portal.invoice.statuses"
  );
  const styles =
    kind === "job"
      ? JOB_STYLES[status as JobStatus]
      : INVOICE_STYLES[status as InvoiceStatus];

  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        styles
      )}
    >
      {t(status)}
    </span>
  );
}
