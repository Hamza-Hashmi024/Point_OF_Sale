import { DEFAULT_CURRENCY, DEFAULT_VAT_RATE } from "../../shared/constants/saudi";

export const appConfig = {
  appName: "Zood POS",
  countryCode: "SA",
  currency: DEFAULT_CURRENCY,
  defaultVatRate: DEFAULT_VAT_RATE,
  supportedLocales: ["en-SA", "ar-SA"],
  zood: {
    enabledByDefault: false,
  },
} as const;
