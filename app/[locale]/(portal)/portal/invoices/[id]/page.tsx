import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link, redirect } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatDate, formatMYR } from "@/lib/format";
import type { Locale } from "@/i18n/routing";
import type { Invoice } from "@/lib/db-types";
import { ArrowLeft } from "lucide-react";
import StatusBadge from "@/components/portal/StatusBadge";
import PayButton from "@/components/portal/PayButton";

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("portal");

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect({ href: "/portal/login", locale });
  }

  const { data: invoice } = await supabase
    .from("invoices")
    .select("*")
    .eq("id", id)
    .maybeSingle<Invoice>();

  if (!invoice) notFound();

  return (
    <div className="container-max py-10">
      <Link
        href="/portal/dashboard"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
      >
        <ArrowLeft size={14} />
        {t("invoice.back")}
      </Link>

      <div className="mt-6 card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t("invoice.description")}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              {invoice.description ?? "Invoice"}
            </h1>
          </div>
          <StatusBadge status={invoice.status} kind="invoice" />
        </div>

        <dl className="mt-8 grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t("invoice.amount")}
            </dt>
            <dd className="mt-1 text-2xl font-bold text-brand-ink">
              {formatMYR(invoice.amount_cents)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t("invoice.issued")}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-brand-ink">
              {formatDate(invoice.created_at, locale)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t("invoice.paid")}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-brand-ink">
              {formatDate(invoice.billplz_paid_at, locale)}
            </dd>
          </div>
        </dl>

        {invoice.status !== "paid" && invoice.status !== "cancelled" && (
          <div className="mt-8 border-t border-brand-border pt-6">
            <PayButton invoiceId={invoice.id} />
          </div>
        )}
      </div>
    </div>
  );
}
