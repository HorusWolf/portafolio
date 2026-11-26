export function money(cents: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

export function timeShort(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("es-NI", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(iso));
}

export function dateLong(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("es-NI", {
    timeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(iso));
}

export function dateShort(value: Date | string, timeZone: string): string {
  return new Intl.DateTimeFormat("es-NI", {
    timeZone,
    day: "2-digit",
    month: "short",
  }).format(typeof value === "string" ? new Date(value) : value);
}

export function weekdayShort(value: Date | string, timeZone: string): string {
  return new Intl.DateTimeFormat("es-NI", {
    timeZone,
    weekday: "short",
  }).format(typeof value === "string" ? new Date(value) : value);
}
