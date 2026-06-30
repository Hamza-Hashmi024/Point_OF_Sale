import type { EntityId } from "../../shared/types/common.types";
import type { Product } from "../../features/products/types/product.types";

export type ProductRepository = {
  findById: (id: EntityId) => Promise<Product | null>;
  findByBarcode: (barcode: string) => Promise<Product | null>;
  search: (query: string) => Promise<Product[]>;
  listActive: () => Promise<Product[]>;
  upsertMany: (products: Product[]) => Promise<void>;
  reduceStock: (
    productId: EntityId,
    quantity: number,
    auditId: EntityId,
  ) => Promise<void>;
};
