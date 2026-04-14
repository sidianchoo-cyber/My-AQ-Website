"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Menu, X, Phone, Zap } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#about", label: t("about") },
    { href: "#services", label: t("services") },
    { href: "#solar", label: t("solar") },
    { href: "#partners", label: t("partners") },
    { href: "#careers", label: t("careers") },
    { href: "#contact", label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-brand-border/70 bg-white/85 backdrop-blur">
      <div className="container-max flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-brand-ink"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary text-white">
            <Zap size={18} strokeWidth={2.5} />
          </span>
          <span className="text-base tracking-tight">
            AQ Technology <span className="text-brand-primary">Services</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={`/${locale}${link.href}`}
              className="text-sm font-medium text-slate-600 transition hover:text-brand-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Link href="/portal/login" className="btn-ghost !px-4 !py-2">
            {t("portal")}
          </Link>
          <a
            href="tel:+60163238678"
            className="btn-primary !px-4 !py-2"
            aria-label={t("callUs")}
          >
            <Phone size={16} />
            016-323 8678
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-border bg-white lg:hidden"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-brand-border bg-white lg:hidden">
          <div className="container-max flex flex-col gap-1 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={`/${locale}${link.href}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-mist"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <LanguageSwitcher />
              <Link
                href="/portal/login"
                onClick={() => setOpen(false)}
                className="btn-ghost !px-3 !py-2 text-xs"
              >
                {t("portal")}
              </Link>
            </div>
            <a
              href="tel:+60163238678"
              className="btn-primary mt-2 w-full"
            >
              <Phone size={16} />
              016-323 8678
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
