import { DEFAULT_CURRENCY, DEFAULT_LOCALE } from "../constants/saudi";

const sarFormatter = new Intl.NumberFormat(DEFAULT_LOCALE, {
  style: "currency",
  currency: DEFAULT_CURRENCY,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrency(amount: number) {
  return sarFormatter.format(amount);
}
