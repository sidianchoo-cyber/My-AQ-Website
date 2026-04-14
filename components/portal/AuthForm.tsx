"use client";

import { useState, useTransition } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/client";
import { Mail, Lock, User, Phone, LogIn, UserPlus } from "lucide-react";

interface Props {
  mode: "login" | "signup";
}

export default function AuthForm({ mode }: Props) {
  const t = useTranslations("portal");
  const locale = useLocale();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [magicSent, setMagicSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const fullName = String(data.get("fullName") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();

    setError(null);

    startTransition(async () => {
      const supabase = createClient();

      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              phone,
              preferred_language: locale,
            },
          },
        });
        if (error) {
          setError(error.message);
          return;
        }
        router.replace("/portal/dashboard");
        router.refresh();
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) {
          setError(error.message);
          return;
        }
        router.replace("/portal/dashboard");
        router.refresh();
      }
    });
  }

  async function sendMagicLink() {
    const emailInput = document.querySelector<HTMLInputElement>(
      'input[name="email"]'
    );
    const email = emailInput?.value?.trim();
    if (!email) {
      setError("Enter your email first.");
      return;
    }
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo:
          typeof window !== "undefined"
            ? `${window.location.origin}/${locale}/portal/dashboard`
            : undefined,
      },
    });
    if (error) {
      setError(error.message);
      return;
    }
    setMagicSent(true);
  }

  const isSignup = mode === "signup";

  return (
    <div className="container-max flex items-center justify-center py-12 sm:py-20">
      <div className="w-full max-w-md">
        <div className="card">
          <h1 className="text-2xl font-bold tracking-tight">
            {isSignup ? t("signupTitle") : t("loginTitle")}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {isSignup ? t("signupSubtitle") : t("loginSubtitle")}
          </p>

          <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
            {isSignup && (
              <>
                <IconField
                  icon={<User size={16} />}
                  label={t("fields.fullName")}
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                />
                <IconField
                  icon={<Phone size={16} />}
                  label={t("fields.phone")}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                />
              </>
            )}
            <IconField
              icon={<Mail size={16} />}
              label={t("fields.email")}
              name="email"
              type="email"
              required
              autoComplete="email"
            />
            <IconField
              icon={<Lock size={16} />}
              label={t("fields.password")}
              name="password"
              type="password"
              required
              autoComplete={isSignup ? "new-password" : "current-password"}
              minLength={isSignup ? 8 : undefined}
            />

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSignup ? <UserPlus size={16} /> : <LogIn size={16} />}
              {isSignup ? t("signupCta") : t("loginCta")}
            </button>

            {!isSignup && (
              <button
                type="button"
                onClick={sendMagicLink}
                className="text-center text-xs font-medium text-brand-primary hover:underline"
              >
                {t("magicLink")}
              </button>
            )}
            {magicSent && (
              <p className="rounded-lg bg-brand-secondary/10 px-3 py-2 text-center text-sm text-brand-secondary">
                {t("magicSent")}
              </p>
            )}
          </form>

          <div className="mt-6 border-t border-brand-border pt-4 text-center text-sm text-slate-600">
            {isSignup ? (
              <>
                {t("haveAccount")}{" "}
                <Link
                  href="/portal/login"
                  className="font-semibold text-brand-primary hover:underline"
                >
                  {t("loginCta")}
                </Link>
              </>
            ) : (
              <>
                {t("noAccount")}{" "}
                <Link
                  href="/portal/signup"
                  className="font-semibold text-brand-primary hover:underline"
                >
                  {t("signupCta")}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function IconField({
  icon,
  label,
  ...props
}: {
  icon: React.ReactNode;
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="text-sm font-medium text-slate-700">
      {label}
      <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-brand-border bg-white px-3 focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/20">
        <span className="text-slate-400">{icon}</span>
        <input
          {...props}
          className="flex-1 border-0 bg-transparent py-2 text-sm outline-none"
        />
      </div>
    </label>
  );
}
