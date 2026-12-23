export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatNumber(value: number, locale: string) {
  return new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US").format(value);
}
