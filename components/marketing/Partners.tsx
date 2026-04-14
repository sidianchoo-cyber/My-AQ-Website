import { useTranslations } from "next-intl";
import { Handshake, ArrowRight } from "lucide-react";

export default function Partners() {
  const t = useTranslations("partners");

  return (
    <section id="partners" className="section">
      <div className="container-max">
        <div className="relative overflow-hidden rounded-3xl border border-brand-border bg-white p-8 shadow-card sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-secondary/10 blur-3xl"
          />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-secondary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-secondary">
                <Handshake size={14} />
                {t("eyebrow")}
              </div>
              <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                {t("title")}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t("body")}
              </p>
            </div>
            <a
              href="mailto:cannes@outlook.my?subject=Designer%20Partnership%20Enquiry"
              className="btn-primary group whitespace-nowrap"
            >
              {t("cta")}
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
