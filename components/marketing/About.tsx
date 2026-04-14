import { useTranslations } from "next-intl";
import { BadgeCheck, MapPin, ReceiptText } from "lucide-react";

export default function About() {
  const t = useTranslations("about");
  const tMission = useTranslations("mission");

  return (
    <section id="about" className="section">
      <div className="container-max grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            {t("body")}
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {t("body2")}
          </p>

          <div className="mt-10 rounded-2xl border border-brand-border bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-primary">
              {tMission("title")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {tMission("body")}
            </p>
          </div>
        </div>

        <div className="grid gap-4">
          <InfoRow
            icon={<BadgeCheck size={20} />}
            label={t("ssm")}
            value="SA0224833-W"
          />
          <InfoRow
            icon={<ReceiptText size={20} />}
            label={t("tin")}
            value="IG10589752030"
          />
          <InfoRow
            icon={<MapPin size={20} />}
            label={t("location")}
            value={t("locationValue")}
          />
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-brand-border bg-white p-5">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <p className="mt-0.5 text-base font-semibold text-brand-ink">
          {value}
        </p>
      </div>
    </div>
  );
}
