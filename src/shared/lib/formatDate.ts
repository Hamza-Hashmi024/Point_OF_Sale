import { DEFAULT_LOCALE } from "../constants/saudi";

const dateTimeFormatter = new Intl.DateTimeFormat(DEFAULT_LOCALE, {
  dateStyle: "medium",
  timeStyle: "short",
});

export function formatDate(value: Date | string) {
  return dateTimeFormatter.format(
    typeof value === "string" ? new Date(value) : value,
  );
}
