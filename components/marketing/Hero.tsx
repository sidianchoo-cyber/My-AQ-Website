import { useTranslations } from "next-intl";
import { Phone, ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-primary via-brand-primary-dark to-[#051a45] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(245,158,11,0.35), transparent 45%), radial-gradient(circle at 80% 70%, rgba(22,163,74,0.35), transparent 40%)",
        }}
      />
      <div className="container-max relative flex flex-col items-center gap-10 py-20 text-center sm:py-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white/90 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
          {t("eyebrow")}
        </div>

        <h1 className="max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          {t("title")}
        </h1>

        <p className="max-w-2xl text-balance text-base text-white/80 sm:text-lg">
          {t("subtitle")}
        </p>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <a href="#contact" className="btn-accent group">
            {t("ctaQuote")}
            <ArrowRight
              size={16}
              className="transition group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="tel:+60163238678"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
          >
            <Phone size={16} />
            {t("ctaCall")}
          </a>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-white/85">
          <ShieldCheck size={14} className="text-brand-accent" />
          {t("trustBadge")}
        </div>
      </div>
    </section>
  );
}
