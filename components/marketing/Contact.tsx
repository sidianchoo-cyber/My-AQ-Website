"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Mail, Phone, MapPin, Clock, Briefcase, Send } from "lucide-react";
import { submitContactEnquiry } from "@/app/actions/contact";

export default function Contact() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setErrorMsg("");

    const result = await submitContactEnquiry({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      message: String(data.get("message") ?? ""),
      language: locale,
    });

    if (result.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
      setErrorMsg(result.error);
    }
  }

  return (
    <section id="contact" className="section bg-white">
      <div className="container-max">
        <div className="max-w-2xl">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {t("subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <form
            onSubmit={onSubmit}
            className="card flex flex-col gap-4"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label={t("form.name")}
                name="name"
                type="text"
                required
                autoComplete="name"
              />
              <Field
                label={t("form.email")}
                name="email"
                type="email"
                required
                autoComplete="email"
              />
            </div>
            <Field
              label={t("form.phone")}
              name="phone"
              type="tel"
              autoComplete="tel"
            />
            <div>
              <label className="text-sm font-medium text-slate-700">
                {t("form.message")}
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="mt-1.5 block w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-sm shadow-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary self-start disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Send size={16} />
              {status === "sending" ? t("form.sending") : t("form.submit")}
            </button>

            {status === "success" && (
              <p className="rounded-lg bg-brand-secondary/10 px-3 py-2 text-sm text-brand-secondary">
                {t("form.success")}
              </p>
            )}
            {status === "error" && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {t("form.error")}
                {errorMsg ? ` (${errorMsg})` : ""} —{" "}
                <a
                  className="underline"
                  href="mailto:cannes@outlook.my"
                >
                  cannes@outlook.my
                </a>
              </p>
            )}
          </form>

          <aside className="card flex flex-col gap-5">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-primary">
              {t("info.title")}
            </h3>
            <InfoItem
              icon={<Mail size={18} />}
              label={t("info.email")}
              value={
                <a
                  href="mailto:cannes@outlook.my"
                  className="hover:underline"
                >
                  cannes@outlook.my
                </a>
              }
            />
            <InfoItem
              icon={<Phone size={18} />}
              label={t("info.phone")}
              value={
                <a href="tel:+60163238678" className="hover:underline">
                  016-323 8678
                </a>
              }
            />
            <InfoItem
              icon={<MapPin size={18} />}
              label={t("info.location")}
              value={t("info.locationValue")}
            />
            <InfoItem
              icon={<Clock size={18} />}
              label={t("info.hours")}
              value={t("info.hoursValue")}
            />
            <InfoItem
              icon={<Briefcase size={18} />}
              label={t("info.activity")}
              value={t("info.activityValue")}
            />
          </aside>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  ...props
}: {
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="text-sm font-medium text-slate-700">
      {label}
      <input
        {...props}
        className="mt-1.5 block w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-sm shadow-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
      />
    </label>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-medium text-brand-ink">{value}</p>
      </div>
    </div>
  );
}
