import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { redirect, Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/i18n/routing";
import type { Job, JobStatusEvent, JobPhoto } from "@/lib/db-types";
import { ArrowLeft, Calendar, User, ImageOff } from "lucide-react";
import StatusBadge from "@/components/portal/StatusBadge";

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("portal");

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    notFound();
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect({ href: "/portal/login", locale });
  }

  const { data: job } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", id)
    .maybeSingle<Job>();

  if (!job) notFound();

  const { data: events } = await supabase
    .from("job_status_events")
    .select("*")
    .eq("job_id", id)
    .order("created_at", { ascending: true });

  const { data: photos } = await supabase
    .from("job_photos")
    .select("*")
    .eq("job_id", id)
    .order("uploaded_at", { ascending: false });

  // Generate signed URLs for photos (bucket is private)
  const photoUrls: { id: string; url: string; caption: string | null }[] = [];
  for (const p of (photos ?? []) as JobPhoto[]) {
    const { data } = await supabase.storage
      .from("job-photos")
      .createSignedUrl(p.storage_path, 60 * 60);
    if (data?.signedUrl) {
      photoUrls.push({ id: p.id, url: data.signedUrl, caption: p.caption });
    }
  }

  return (
    <div className="container-max py-10">
      <Link
        href="/portal/dashboard"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
      >
        <ArrowLeft size={14} />
        {t("job.back")}
      </Link>

      <div className="mt-6 card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {job.title}
            </h1>
            {job.description && (
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                {job.description}
              </p>
            )}
          </div>
          <StatusBadge status={job.status} />
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          <MetaItem
            icon={<User size={16} />}
            label={t("job.technician")}
            value={job.technician_name ?? "—"}
          />
          <MetaItem
            icon={<Calendar size={16} />}
            label={t("job.scheduled")}
            value={formatDate(job.scheduled_date, locale)}
          />
          <MetaItem
            icon={<Calendar size={16} />}
            label={t("job.completed")}
            value={formatDate(job.completed_date, locale)}
          />
        </dl>
      </div>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="card">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-primary">
            {t("job.timeline")}
          </h2>
          <ol className="mt-5 space-y-4">
            {((events ?? []) as JobStatusEvent[]).map((ev, i) => (
              <li key={ev.id} className="relative pl-7">
                <span className="absolute left-0 top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                {i < (events?.length ?? 0) - 1 && (
                  <span className="absolute left-[7px] top-5 h-[calc(100%+4px)] w-px bg-brand-border" />
                )}
                <p className="text-sm font-semibold text-brand-ink">
                  <StatusBadge status={ev.status} />
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatDate(ev.created_at, locale)}
                </p>
                {ev.note && (
                  <p className="mt-1 text-sm text-slate-600">{ev.note}</p>
                )}
              </li>
            ))}
            {(events?.length ?? 0) === 0 && (
              <p className="text-sm text-slate-500">—</p>
            )}
          </ol>
        </div>

        <div className="card">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-primary">
            {t("job.photos")}
          </h2>
          {photoUrls.length === 0 ? (
            <div className="mt-5 flex flex-col items-center gap-2 rounded-lg border border-dashed border-brand-border bg-brand-mist py-10 text-center text-sm text-slate-500">
              <ImageOff size={20} />
              {t("job.noPhotos")}
            </div>
          ) : (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {photoUrls.map((p) => (
                <figure
                  key={p.id}
                  className="overflow-hidden rounded-lg border border-brand-border"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.url}
                    alt={p.caption ?? ""}
                    className="aspect-video w-full object-cover"
                  />
                  {p.caption && (
                    <figcaption className="border-t border-brand-border bg-white px-3 py-1.5 text-xs text-slate-600">
                      {p.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-brand-border bg-brand-mist/60 p-3">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
        {icon}
      </span>
      <div>
        <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </dt>
        <dd className="text-sm font-semibold text-brand-ink">{value}</dd>
      </div>
    </div>
  );
}
