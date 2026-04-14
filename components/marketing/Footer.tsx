import { useTranslations } from "next-intl";
import { Zap } from "lucide-react";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-border bg-white">
      <div className="container-max grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 font-bold text-brand-ink">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary text-white">
              <Zap size={18} strokeWidth={2.5} />
            </span>
            <span>
              AQ Technology{" "}
              <span className="text-brand-primary">Services</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
            {t("tagline")}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {tNav("services")}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <a href="#services" className="hover:text-brand-primary">
                {tNav("services")}
              </a>
            </li>
            <li>
              <a href="#solar" className="hover:text-brand-primary">
                {tNav("solar")}
              </a>
            </li>
            <li>
              <a href="#partners" className="hover:text-brand-primary">
                {tNav("partners")}
              </a>
            </li>
            <li>
              <a href="#careers" className="hover:text-brand-primary">
                {tNav("careers")}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {tNav("contact")}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <a
                href="mailto:cannes@outlook.my"
                className="hover:text-brand-primary"
              >
                cannes@outlook.my
              </a>
            </li>
            <li>
              <a
                href="tel:+60163238678"
                className="hover:text-brand-primary"
              >
                016-323 8678
              </a>
            </li>
            <li>Port Klang, Selangor</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-border">
        <div className="container-max flex flex-col items-start justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {year} AQ Technology Services. {t("rights")} SSM: SA0224833-W ·
            TIN: IG10589752030
          </p>
          <p>{t("builtIn")}</p>
        </div>
      </div>
    </footer>
  );
}
