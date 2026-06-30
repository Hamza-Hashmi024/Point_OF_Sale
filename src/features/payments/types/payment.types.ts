import type {
  CurrencyCode,
  EntityId,
  ISODateString,
  MoneyAmount,
} from "../../../shared/types/common.types";

export type PaymentMethod = "cash" | "mada" | "card" | "apple_pay" | "stc_pay";

export type PaymentStatus = "pending" | "approved" | "declined" | "refunded";

export type Payment = {
  id: EntityId;
  saleId: EntityId;
  method: PaymentMethod;
  amount: MoneyAmount;
  currency: CurrencyCode;
  status: PaymentStatus;
  reference?: string;
  paidAt: ISODateString;
  zoodPaymentId?: string;
};
