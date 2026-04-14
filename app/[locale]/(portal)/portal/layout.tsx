import { Link } from "@/i18n/navigation";
import { Zap } from "lucide-react";
import LanguageSwitcher from "@/components/marketing/LanguageSwitcher";
import PortalSignOut from "@/components/portal/PortalSignOut";
import { createClient } from "@/lib/supabase/server";
import { getTranslations } from "next-intl/server";

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations("portal");

  let userEmail: string | null = null;
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    userEmail = user?.email ?? null;
  } catch {
    // Supabase not configured yet — continue without blocking UI.
  }

  return (
    <div className="flex min-h-screen flex-col bg-brand-mist">
      <header className="border-b border-brand-border bg-white">
        <div className="container-max flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-brand-ink"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary text-white">
              <Zap size={18} strokeWidth={2.5} />
            </span>
            <span className="text-base tracking-tight">
              AQ <span className="text-brand-primary">{t("brand")}</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            {userEmail && (
              <>
                <span className="hidden text-xs text-slate-500 sm:inline">
                  {userEmail}
                </span>
                <PortalSignOut />
              </>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
