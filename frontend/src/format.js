export function formatPrice(value, locale = "ru-RU", pendingLabel = "цена уточняется") {
  if (value == null) return pendingLabel;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatWhen(value, locale = "ru-RU") {
  if (!value) return "";
  const date = new Date(value);
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
