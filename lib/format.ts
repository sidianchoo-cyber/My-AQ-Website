export function formatMYR(cents: number): string {
  return new Intl.NumberFormat("en-MY", {
    style: "currency",
    currency: "MYR",
  }).format(cents / 100);
}

export function formatDate(
  value: string | Date | null | undefined,
  locale: string
): string {
  if (!value) return "—";
  const date = typeof value === "string" ? new Date(value) : value;
  const map: Record<string, string> = { en: "en-MY", ms: "ms-MY", zh: "zh-Hans-MY" };
  return new Intl.DateTimeFormat(map[locale] ?? "en-MY", {
    dateStyle: "medium",
  }).format(date);
}
