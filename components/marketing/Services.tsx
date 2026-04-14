import { useTranslations } from "next-intl";
import {
  Cable,
  Grid2x2,
  Lightbulb,
  Router,
  ShieldAlert,
  Settings2,
} from "lucide-react";

const SERVICE_KEYS = [
  { key: "wiring", Icon: Cable },
  { key: "db", Icon: Grid2x2 },
  { key: "lighting", Icon: Lightbulb },
  { key: "networking", Icon: Router },
  { key: "security", Icon: ShieldAlert },
  { key: "appliance", Icon: Settings2 },
] as const;

export default function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="section bg-white">
      <div className="container-max">
        <div className="max-w-2xl">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {t("subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_KEYS.map(({ key, Icon }) => (
            <article key={key} className="card flex flex-col gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                <Icon size={22} />
              </span>
              <h3 className="text-lg font-semibold text-brand-ink">
                {t(`items.${key}.title`)}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {t(`items.${key}.desc`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
