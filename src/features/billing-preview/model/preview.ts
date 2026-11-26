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

export const balanceStates = [
  "active",
  "trial",
  "low",
  "empty",
  "expired",
] as const;
export type BalanceState = (typeof balanceStates)[number];
export const historyStates = [
  "list",
  "emptyHistory",
  "loading",
  "errorHistory",
] as const;
export type HistoryState = (typeof historyStates)[number];
export const paymentResults = ["success", "pending", "error"] as const;
export type PaymentResult = (typeof paymentResults)[number];
export type PaymentMethod = "yoomoney" | "robokassa";
export type PaymentStatus = "paid" | "processing" | "canceled" | "unknown";
export type BillingBalance = {
  count: number;
  total: number;
  expires: string;
  trial: boolean;
};
export type Package = {
  contacts: number;
  period: Period;
  unitPrice: number;
  contactsCost: number;
  extensionFee: number;
  amount: number;
  expires: string;
};
export type PreviewPayment = {
  id: string;
  date: string;
  contacts: number;
  amount: number;
  period: Period;
  expires: string;
  status: PaymentStatus;
};
export type BillingDialog =
  | { kind: "pricing" }
  | { kind: "help" }
  | { kind: "payment"; package: Package }
  | { kind: "result"; package: Package; result: PaymentResult }
  | { kind: "receipt"; payment: PreviewPayment };

export function addDays(day: string, days: number) {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function currentDay(timezone: string) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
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
    maximumFractionDigits: 0,
  }).format(value);
}

export function calculatePackage(
  value: string,
  period: Period,
  baseDay: string,
): Package | null {
  const contacts = Number(value);
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(contacts) || contacts < 300)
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

export function initialBalance(
  state: BalanceState,
  today: string,
): BillingBalance {
  const counts: Record<BalanceState, number> = {
    active: 1720,
    trial: 70,
    low: 30,
    empty: 0,
    expired: 280,
  };
  return {
    count: counts[state],
    total: state === "trial" ? 100 : state === "low" ? 300 : 2000,
    expires: addDays(
      today,
      state === "expired" ? -2 : state === "trial" ? 5 : 12,
    ),
    trial: state === "trial",
  };
}

export function initialPayments(today: string): PreviewPayment[] {
  return (
    [
      {
        daysAgo: 1,
        contacts: 300,
        amount: 3000,
        period: 30,
        status: "processing",
      },
      {
        daysAgo: 12,
        contacts: 2000,
        amount: 16250,
        period: 60,
        status: "paid",
      },
      {
        daysAgo: 16,
        contacts: 900,
        amount: 8100,
        period: 30,
        status: "canceled",
      },
      { daysAgo: 28, contacts: 300, amount: 3500, period: 90, status: "paid" },
      {
        daysAgo: 42,
        contacts: 5000,
        amount: 35000,
        period: 30,
        status: "paid",
      },
      {
        daysAgo: 50,
        contacts: 300,
        amount: 3000,
        period: 30,
        status: "unknown",
      },
      { daysAgo: 63, contacts: 900, amount: 8600, period: 90, status: "paid" },
      {
        daysAgo: 72,
        contacts: 2000,
        amount: 16000,
        period: 30,
        status: "paid",
      },
    ] satisfies {
      daysAgo: number;
      contacts: number;
      amount: number;
      period: Period;
      status: PaymentStatus;
    }[]
  ).map((payment, index) => ({
    id: `preview-payment-${String(index + 1).padStart(4, "0")}`,
    date: addDays(today, -payment.daysAgo),
    contacts: payment.contacts,
    amount: payment.amount,
    period: payment.period,
    expires: addDays(today, payment.period - payment.daysAgo),
    status: payment.status,
  }));
}
