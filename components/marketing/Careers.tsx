import { useTranslations } from "next-intl";
import { GraduationCap, ArrowRight } from "lucide-react";

export default function Careers() {
  const t = useTranslations("careers");

  return (
    <section
      id="careers"
      className="section bg-gradient-to-b from-brand-mist to-white"
    >
      <div className="container-max grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-primary text-white shadow-card">
            <GraduationCap size={26} />
          </span>
          <div>
            <p className="eyebrow">{t("eyebrow")}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {t("title")}
            </h2>
          </div>
        </div>

        <div>
          <p className="text-base leading-relaxed text-slate-600">
            {t("body")}
          </p>
          <a
            href="mailto:cannes@outlook.my?subject=Career%20Application"
            className="btn-primary group mt-6"
          >
            {t("cta")}
            <ArrowRight
              size={16}
              className="transition group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
