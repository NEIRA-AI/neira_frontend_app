export const maximumPackageContacts = 2_147_483_647;

export const periods = [30, 60, 90] as const;
export type Period = (typeof periods)[number];
export const priceTiers = [
  { minimum: 300, maximum: 899, price: 10 },
  { minimum: 900, maximum: 1999, price: 9 },
  { minimum: 2000, maximum: 4999, price: 8 },
  { minimum: 5000, maximum: 9999, price: 7 },
  { minimum: 10000, maximum: 19999, price: 6 },
  { minimum: 20000, maximum: 49999, price: 5 },
  { minimum: 50000, maximum: 99999, price: 4 },
  { minimum: 100000, maximum: 199999, price: 3 },
  { minimum: 200000, maximum: null, price: 2 },
] as const;
const extensionFees: Record<Period, number> = { 30: 0, 60: 250, 90: 500 };

export type Package = {
  contacts: number;
  period: Period;
  unitPrice: number;
  contactsCost: number;
  extensionFee: number;
  amount: number;
  expires: string;
};
function addDays(day: string, days: number) {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function currentDay(timezone: string, date = new Date()) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (name: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === name)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function formatDate(day: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: "UTC",
    dateStyle: "short",
  }).format(new Date(`${day}T12:00:00Z`));
}

export function rubles(value: number, locale: string) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function calculatePackage(
  value: string,
  period: Period,
  baseDay: string,
): Package | null {
  const contacts = Number(value);
  if (
    !/^\d+$/.test(value) ||
    !Number.isSafeInteger(contacts) ||
    contacts < 300 ||
    contacts > maximumPackageContacts
  )
    return null;
  const tier = priceTiers.find(
    (item) => item.maximum === null || contacts <= item.maximum,
  )!;
  const contactsCost = contacts * tier.price;
  if (!Number.isSafeInteger(contactsCost + extensionFees[period])) return null;
  return {
    contacts,
    period,
    unitPrice: tier.price,
    contactsCost,
    extensionFee: extensionFees[period],
    amount: contactsCost + extensionFees[period],
    expires: addDays(baseDay, period),
  };
}
