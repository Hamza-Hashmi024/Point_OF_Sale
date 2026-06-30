import type {
  CurrencyCode,
  EntityId,
  MoneyAmount,
} from "../../../shared/types/common.types";

export type CartItem = {
  localId: EntityId;
  productId: EntityId;
  sku: string;
  barcode?: string;
  nameEn: string;
  nameAr?: string;
  quantity: number;
  unitPriceExcludingVat: MoneyAmount;
  vatRate: number;
  discountAmount: MoneyAmount;
  note?: string;
};

export type CartLineTotals = {
  subtotalExcludingVat: MoneyAmount;
  discountAmount: MoneyAmount;
  taxableAmount: MoneyAmount;
  vatAmount: MoneyAmount;
  totalIncludingVat: MoneyAmount;
};

export type CartTotals = CartLineTotals & {
  currency: CurrencyCode;
  itemCount: number;
};
