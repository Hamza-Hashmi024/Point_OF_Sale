import type {
  CurrencyCode,
  EntityId,
  ISODateString,
  MoneyAmount,
} from "../../../shared/types/common.types";
import type { Payment } from "../../payments/types/payment.types";
import type { Sale, SaleItem } from "../../sales/types/sale.types";

export type ZatcaStatus =
  | "not_submitted"
  | "queued"
  | "submitted"
  | "accepted"
  | "rejected"
  | "failed";

export type InvoiceSnapshot = {
  sale: Sale;
  items: SaleItem[];
  payments: Payment[];
  seller: {
    nameEn: string;
    nameAr?: string;
    vatNumber: string;
  };
  totals: {
    subtotalExcludingVat: MoneyAmount;
    discountAmount: MoneyAmount;
    vatAmount: MoneyAmount;
    totalIncludingVat: MoneyAmount;
    currency: CurrencyCode;
  };
};

export type Invoice = {
  id: EntityId;
  saleId: EntityId;
  invoiceNumber: string;
  issueDate: ISODateString;
  currency: CurrencyCode;
  vatAmount: MoneyAmount;
  totalIncludingVat: MoneyAmount;
  qrPayload?: string;
  snapshot: InvoiceSnapshot;
  zatcaStatus: ZatcaStatus;
  zoodInvoiceId?: string;
};
