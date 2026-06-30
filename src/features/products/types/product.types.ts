import type {
  CurrencyCode,
  EntityId,
  ISODateString,
  MoneyAmount,
} from "../../../shared/types/common.types";

export type ProductVatCategory = "standard" | "zero_rated" | "exempt";

export type Product = {
  id: EntityId;
  sku: string;
  barcode?: string;
  nameEn: string;
  nameAr?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  priceExcludingVat: MoneyAmount;
  priceIncludingVat: MoneyAmount;
  currency: CurrencyCode;
  vatRate: number;
  vatCategory: ProductVatCategory;
  trackInventory: boolean;
  stockOnHand: number;
  isActive: boolean;
  zoodProductId?: string;
  updatedAt: ISODateString;
};
