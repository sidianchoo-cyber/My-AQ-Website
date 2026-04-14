import { setRequestLocale, getTranslations } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Locale } from "@/i18n/routing";
import type { Invoice, Job } from "@/lib/db-types";
import { formatMYR, formatDate } from "@/lib/format";
import {
  Briefcase,
  Receipt,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import StatusBadge from "@/components/portal/StatusBadge";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("portal");

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return <SupabaseNotConfigured />;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect({ href: "/portal/login", locale });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user!.id)
    .maybeSingle();

  const { data: jobs } = await supabase
    .from("jobs")
    .select("*")
    .in("status", ["scheduled", "in_progress"])
    .order("created_at", { ascending: false });

  const { data: invoices } = await supabase
    .from("invoices")
    .select("*")
    .in("status", ["sent"])
    .order("created_at", { ascending: false });

  const greetName =
    profile?.full_name?.split(" ")[0] ?? user!.email?.split("@")[0] ?? "friend";

  return (
    <div className="container-max py-10">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        {t("dashboard.greeting", { name: greetName })}
      </h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
              <Briefcase size={18} />
            </span>
            <h2 className="text-lg font-semibold">
              {t("dashboard.activeJobs")}
            </h2>
          </div>

          {(jobs?.length ?? 0) === 0 ? (
            <p className="mt-4 text-sm text-slate-600">{t("dashboard.noJobs")}</p>
          ) : (
            <ul className="mt-5 flex flex-col divide-y divide-brand-border">
              {(jobs as Job[]).map((job) => (
                <li
                  key={job.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-brand-ink">
                      {job.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {formatDate(job.scheduled_date, locale)} ·{" "}
                      <StatusBadge status={job.status} />
                    </p>
                  </div>
                  <Link
                    href={`/portal/jobs/${job.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
                  >
                    {t("dashboard.viewJob")} <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-accent/20 text-brand-accent">
              <Receipt size={18} />
            </span>
            <h2 className="text-lg font-semibold">
              {t("dashboard.outstanding")}
            </h2>
          </div>

          {(invoices?.length ?? 0) === 0 ? (
            <p className="mt-4 text-sm text-slate-600">
              {t("dashboard.noInvoices")}
            </p>
          ) : (
            <ul className="mt-5 flex flex-col divide-y divide-brand-border">
              {(invoices as Invoice[]).map((inv) => (
                <li
                  key={inv.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-brand-ink">
                      {inv.description ?? "Invoice"}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {formatMYR(inv.amount_cents)} ·{" "}
                      {formatDate(inv.created_at, locale)}
                    </p>
                  </div>
                  <Link
                    href={`/portal/invoices/${inv.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
                  >
                    {t("dashboard.viewInvoice")} <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function SupabaseNotConfigured() {
  return (
    <div className="container-max py-10">
      <div className="card flex items-start gap-3 border-amber-200 bg-amber-50">
        <AlertCircle className="mt-0.5 text-amber-600" size={20} />
        <div>
          <h2 className="text-base font-semibold text-amber-900">
            Portal not configured yet
          </h2>
          <p className="mt-1 text-sm text-amber-900/80">
            Set <code className="rounded bg-white/60 px-1">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
            <code className="rounded bg-white/60 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>,
            and{" "}
            <code className="rounded bg-white/60 px-1">SUPABASE_SERVICE_ROLE_KEY</code>{" "}
            in <code className="rounded bg-white/60 px-1">.env.local</code> to
            enable the customer portal. See <code>README.md</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
