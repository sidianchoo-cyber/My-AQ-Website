"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTransition } from "react";
import { Globe } from "lucide-react";
import clsx from "clsx";
import { routing } from "@/i18n/routing";

const LABELS: Record<string, string> = {
  en: "EN",
  ms: "BM",
  zh: "中文",
};

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: string) {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next as (typeof routing.locales)[number] });
    });
  }

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-white p-1"
      role="group"
      aria-label="Language selector"
    >
      <Globe size={14} className="ml-2 text-slate-500" aria-hidden />
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => switchTo(l)}
          disabled={isPending}
          className={clsx(
            "rounded-full px-2.5 py-1 text-xs font-semibold transition",
            l === locale
              ? "bg-brand-primary text-white"
              : "text-slate-600 hover:bg-brand-mist"
          )}
          aria-pressed={l === locale}
        >
          {LABELS[l]}
        </button>
      ))}
    </div>
  );
}
