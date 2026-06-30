import type {
  CurrencyCode,
  EntityId,
  ISODateString,
  MoneyAmount,
} from "../../../shared/types/common.types";
import type { PaymentMethod } from "../../payments/types/payment.types";

export type SaleStatus = "draft" | "completed" | "voided" | "refunded";

export type SaleItem = {
  id: EntityId;
  saleId: EntityId;
  productId: EntityId;
  sku: string;
  barcode?: string;
  productNameEn: string;
  productNameAr?: string;
  quantity: number;
  unitPriceExcludingVat: MoneyAmount;
  discountAmount: MoneyAmount;
  vatRate: number;
  vatAmount: MoneyAmount;
  totalIncludingVat: MoneyAmount;
};

export type Sale = {
  id: EntityId;
  terminalId: EntityId;
  cashierId: EntityId;
  branchId?: EntityId;
  status: SaleStatus;
  items: SaleItem[];
  paymentMethods: PaymentMethod[];
  subtotalExcludingVat: MoneyAmount;
  discountAmount: MoneyAmount;
  vatAmount: MoneyAmount;
  totalIncludingVat: MoneyAmount;
  currency: CurrencyCode;
  invoiceId?: EntityId;
  idempotencyKey: string;
  completedAt: ISODateString;
  zoodSaleId?: string;
};
